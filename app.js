var Vt=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};function v0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function M0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ha(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function zp(){let n=Ha("canvas");return n.style.display="block",n}function zu(...n){let e="THREE."+n.shift();Ur?Ur("log",e,...n):console.log(e,...n)}function Vp(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ze(...n){n=Vp(n);let e="THREE."+n.shift();if(Ur)Ur("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Fe(...n){n=Vp(n);let e="THREE."+n.shift();if(Ur)Ur("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ii(...n){let e=n.join(" ");e in Lf||(Lf[e]=!0,ze(...n))}function Hp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Zr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function Vu(n,e){return(n%e+e)%e}function S0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function b0(n,e,t){return n!==e?(t-n)/(e-n):0}function ka(n,e,t){return(1-t)*n+t*e}function w0(n,e,t,i){return ka(n,e,1-Math.exp(-t*i))}function E0(n,e=1){return e-Math.abs(Vu(n,e*2)-e)}function T0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function A0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function R0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function C0(n,e){return n+Math.random()*(e-n)}function P0(n){return n*(.5-Math.random())}function I0(n){n!==void 0&&(Nf=n);let e=Nf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function L0(n){return n*Ba}function N0(n){return n*Fr}function D0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function U0(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function po(n){return Math.pow(2,Math.floor(Math.log2(n)))}function F0(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),f=r((e-i)/2),u=a((e-i)/2),m=r((i-e)/2),p=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*f,l*u,o*c);break;case"YZY":n.set(l*u,o*h,l*f,o*c);break;case"ZXZ":n.set(l*f,l*u,o*h,o*c);break;case"XZX":n.set(o*h,l*p,l*m,o*c);break;case"YXY":n.set(l*m,o*h,l*p,o*c);break;case"ZYZ":n.set(l*p,l*m,o*h,o*c);break;default:ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Hu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Wp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Hu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Xp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Hu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}function O0(){let n={enabled:!0,workingColorSpace:ci,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ht&&(s.r=Qi(s.r),s.g=Qi(s.g),s.b=Qi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ht&&(s.r=Ir(s.r),s.g=Ir(s.g),s.b=Ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===mi?Va:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ci]:{primaries:e,whitePoint:i,transfer:Va,toXYZ:Uf,fromXYZ:Ff,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:e,whitePoint:i,transfer:ht,toXYZ:Uf,fromXYZ:Ff,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}}),n}function Qi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ir(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function zh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Cl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}function Xh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function Qh(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){qs.fromArray(n,r);let o=s.x*Math.abs(qs.x)+s.y*Math.abs(qs.y)+s.z*Math.abs(qs.z),l=e.dot(qs),c=t.dot(qs),h=i.dot(qs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function ex(n,e,t,i,s,r,a,o){let l;if(e.side===_n?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===ui,o),l===null)return null;dl.copy(o),dl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(dl);return c<t.near||c>t.far?null:{distance:c,point:dl.clone(),object:n}}function fl(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,rl),n.getVertexAttribute("position",l,al),n.getVertexAttribute("position",c,ol);let h=ex(n,e,t,i,rl,al,ol,Jf);if(h){let f=new N;Wa.getBarycoord(Jf,rl,al,ol,f),s&&(n.getVertexAttribute("uv",o,ll),n.getVertexAttribute("uv",l,cl),n.getVertexAttribute("uv",c,hl),h.uv=new We().addScaledVector(ll,f.x).addScaledVector(cl,f.y).addScaledVector(hl,f.z)),r&&(n.getVertexAttribute("uv1",o,ll),n.getVertexAttribute("uv1",l,cl),n.getVertexAttribute("uv1",c,hl),h.uv1=new We().addScaledVector(ll,f.x).addScaledVector(cl,f.y).addScaledVector(hl,f.z)),a&&(n.getVertexAttribute("normal",o,qf),n.getVertexAttribute("normal",l,Yf),n.getVertexAttribute("normal",c,Zf),h.normal=new N().addScaledVector(qf,f.x).addScaledVector(Yf,f.y).addScaledVector(Zf,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new N,materialIndex:0};Wa.getNormal(rl,al,ol,u.normal),h.face=u,h.barycoord=f}return h}function tr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(jf(s))s.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(jf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function un(n){let e={};for(let t=0;t<n.length;t++){let i=tr(n[t]);for(let s in i)e[s]=i[s]}return e}function jf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function nx(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Wu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}function Rr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ml(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function qp(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function rx(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function ax(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=qp(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=rx(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function Qf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function ep(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}function ap(n,e){return n.distance-e.distance}function du(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)du(r[a],e,t,!0)}}function qu(n,e,t,i){let s=mx(i);switch(t){case Nu:return n*e;case Uu:return n*e/s.components*s.byteLength;case ec:return n*e/s.components*s.byteLength;case Ps:return n*e*2/s.components*s.byteLength;case tc:return n*e*2/s.components*s.byteLength;case Du:return n*e*3/s.components*s.byteLength;case pi:return n*e*4/s.components*s.byteLength;case nc:return n*e*4/s.components*s.byteLength;case ao:case oo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case lo:case co:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case sc:case ac:return Math.max(n,16)*Math.max(e,8)/4;case ic:case rc:return Math.max(n,8)*Math.max(e,8)/2;case oc:case lc:case hc:case uc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case cc:case ho:case dc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case mc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case gc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case xc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case _c:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case vc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case yc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Mc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Sc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case bc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case wc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ec:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Tc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ac:case Rc:case Cc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Pc:case Ic:return Math.ceil(n/4)*Math.ceil(e/4)*8;case uo:case Lc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function mx(n){switch(n){case An:case Cu:return{byteLength:1,components:1};case Yr:case Pu:case fi:return{byteLength:2,components:1};case jl:case Ql:return{byteLength:2,components:4};case di:case Kl:case Rn:return{byteLength:4,components:1};case Iu:case Lu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var op,pu,lp,Ks,cp,$r,ui,_n,Tn,js,qr,mu,gu,xu,hp,Qs,up,dp,fp,pp,mp,gp,xp,_p,_u,vu,vp,yp,Mp,Sp,bp,wp,Ep,Tp,Ap,Ml,Sl,bl,ws,wl,El,Lr,Tl,yu,Rp,Cp,Ui,Mu,Su,bu,wu,io,Eu,Tu,Au,is,Cs,so,ro,Nr,Pi,Al,It,Jl,Ru,sn,Pp,ss,An,Cu,Pu,Yr,Kl,di,Rn,fi,jl,Ql,er,Iu,Lu,Nu,Du,pi,Li,Fi,Uu,ec,Ps,tc,nc,ao,oo,lo,co,ic,sc,rc,ac,oc,lc,cc,hc,uc,ho,dc,fc,pc,mc,gc,xc,_c,vc,yc,Mc,Sc,bc,wc,Ec,Tc,Ac,Rc,Cc,Pc,Ic,uo,Lc,za,Rl,vl,au,ou,lu,cu,Ip,fo,Lp,mi,$t,ci,Va,ht,yl,Np,Dp,Up,Fp,Fu,Op,Bp,Ou,Bu,kp,ku,Kn,Dr,y0,Lf,Ur,Gp,Ni,ln,Nf,Ba,Fr,Gu,We,bn,N,Bh,Df,He,kh,Uf,Ff,it,_r,Cl,B0,Or,k0,Vh,wn,mt,Pl,gn,Ga,Il,ft,vr,ri,z0,V0,ys,Yo,Un,Of,Bf,es,Br,H0,kf,yr,Yi,Zo,Da,G0,W0,zf,Vf,Hf,Gf,X0,Mr,Hh,Gh,Wh,Bn,qt,$0,kr,$p,ai,Xs,$e,cn,zr,oi,Zi,$h,Ji,Sr,br,Wf,qh,Yh,Zh,Jh,Kh,jh,Wa,xn,Ki,li,Jo,wr,Er,Tr,Ms,Ss,$s,Ua,Ko,jo,qs,q0,Ht,Qo,Y0,mn,Xa,$a,Gt,Z0,Fa,eu,Vr,J0,Jn,tu,Ar,Fn,Oa,Ri,el,tl,En,nu,K0,j0,On,Q0,Di,ji,iu,nl,il,qa,Ll,Xf,Ys,sl,$f,rl,al,ol,qf,Yf,Zf,ll,cl,hl,su,ul,Jf,dl,Ft,Hr,Zs,tx,pl,Es,Kf,Nl,Ya,hi,Za,Ja,Gr,Ka,ts,ja,Nc,ix,sx,hn,Dl,Wr,Qa,Ul,Fl,Ts,Ol,Bl,kl,zl,kn,As,Vl,Hl,Gl,eo,Rs,Wl,Xl,Yp,$l,ql,ru,tp,np,Yl,gl,xl,Ci,to,bs,ip,sp,pn,ns,hu,Js,Cr,Pr,Xr,Zl,Xu,ox,$u,lx,cx,hx,ux,dx,fx,px,_l,uu,wt,ub,rp,no,fu,Yu=Vt(()=>{op=0,pu=1,lp=2,Ks=1,cp=2,$r=3,ui=0,_n=1,Tn=2,js=0,qr=1,mu=2,gu=3,xu=4,hp=5,Qs=100,up=101,dp=102,fp=103,pp=104,mp=200,gp=201,xp=202,_p=203,_u=204,vu=205,vp=206,yp=207,Mp=208,Sp=209,bp=210,wp=211,Ep=212,Tp=213,Ap=214,Ml=0,Sl=1,bl=2,ws=3,wl=4,El=5,Lr=6,Tl=7,yu=0,Rp=1,Cp=2,Ui=0,Mu=1,Su=2,bu=3,wu=4,io=5,Eu=6,Tu=7,Au=300,is=301,Cs=302,so=303,ro=304,Nr=1e3,Pi=1001,Al=1002,It=1003,Jl=1004,Ru=1005,sn=1006,Pp=1007,ss=1008,An=1009,Cu=1010,Pu=1011,Yr=1012,Kl=1013,di=1014,Rn=1015,fi=1016,jl=1017,Ql=1018,er=1020,Iu=35902,Lu=35899,Nu=1021,Du=1022,pi=1023,Li=1026,Fi=1027,Uu=1028,ec=1029,Ps=1030,tc=1031,nc=1033,ao=33776,oo=33777,lo=33778,co=33779,ic=35840,sc=35841,rc=35842,ac=35843,oc=36196,lc=37492,cc=37496,hc=37488,uc=37489,ho=37490,dc=37491,fc=37808,pc=37809,mc=37810,gc=37811,xc=37812,_c=37813,vc=37814,yc=37815,Mc=37816,Sc=37817,bc=37818,wc=37819,Ec=37820,Tc=37821,Ac=36492,Rc=36494,Cc=36495,Pc=36283,Ic=36284,uo=36285,Lc=36286,za=2300,Rl=2301,vl=2302,au=2303,ou=2400,lu=2401,cu=2402,Ip=3200,fo=0,Lp=1,mi="",$t="srgb",ci="srgb-linear",Va="linear",ht="srgb",yl=7680,Np=519,Dp=512,Up=513,Fp=514,Fu=515,Op=516,Bp=517,Ou=518,Bu=519,kp=35044,ku="300 es",Kn=2e3,Dr=2001;y0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(y0.Float16Array=Float16Array);Lf={},Ur=null;Gp={[Ml]:Ml,[bl]:Lr,[wl]:wl,[ws]:El,[Sl]:Sl,[Lr]:bl,[Tl]:Tl,[El]:ws},Ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nf=1234567,Ba=Math.PI/180,Fr=180/Math.PI;Gu={DEG2RAD:Ba,RAD2DEG:Fr,generateUUID:Zr,clamp:et,euclideanModulo:Vu,mapLinear:S0,inverseLerp:b0,lerp:ka,damp:w0,pingpong:E0,smoothstep:T0,smootherstep:A0,randInt:R0,randFloat:C0,randFloatSpread:P0,seededRandom:I0,degToRad:L0,radToDeg:N0,isPowerOfTwo:D0,ceilPowerOfTwo:U0,floorPowerOfTwo:po,setQuaternionFromProperEuler:F0,normalize:Xp,denormalize:Wp},We=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[a+0],m=r[a+1],p=r[a+2],x=r[a+3];if(f!==x||l!==u||c!==m||h!==p){let d=l*u+c*m+h*p+f*x;d<0&&(u=-u,m=-m,p=-p,x=-x,d=-d);let g=1-o;if(d<.9995){let S=Math.acos(d),C=Math.sin(S);g=Math.sin(g*S)/C,o=Math.sin(o*S)/C,l=l*g+u*o,c=c*g+m*o,h=h*g+p*o,f=f*g+x*o}else{l=l*g+u*o,c=c*g+m*o,h=h*g+p*o,f=f*g+x*o;let S=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=S,c*=S,h*=S,f*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[a],u=r[a+1],m=r[a+2],p=r[a+3];return e[t]=o*p+h*f+l*m-c*u,e[t+1]=l*p+h*u+c*f-o*m,e[t+2]=c*p+h*m+o*u-l*f,e[t+3]=h*p-o*f-l*u-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),f=o(r/2),u=l(i/2),m=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*m*p,this._y=c*m*f-u*h*p,this._z=c*h*p+u*m*f,this._w=c*h*f-u*m*p;break;case"YXZ":this._x=u*h*f+c*m*p,this._y=c*m*f-u*h*p,this._z=c*h*p-u*m*f,this._w=c*h*f+u*m*p;break;case"ZXY":this._x=u*h*f-c*m*p,this._y=c*m*f+u*h*p,this._z=c*h*p+u*m*f,this._w=c*h*f-u*m*p;break;case"ZYX":this._x=u*h*f-c*m*p,this._y=c*m*f+u*h*p,this._z=c*h*p-u*m*f,this._w=c*h*f+u*m*p;break;case"YZX":this._x=u*h*f+c*m*p,this._y=c*m*f+u*h*p,this._z=c*h*p-u*m*f,this._w=c*h*f-u*m*p;break;case"XZY":this._x=u*h*f-c*m*p,this._y=c*m*f-u*h*p,this._z=c*h*p+u*m*f,this._w=c*h*f+u*m*p;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=i+o+f;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(i>o&&i>f){let m=2*Math.sqrt(1+i-o-f);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>f){let m=2*Math.sqrt(1+o-i-f);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+f-i-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Df.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Df.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),f=2*(r*i-a*t);return this.x=t+l*c+a*f-o*h,this.y=i+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Bh.copy(this).projectOnVector(e),this.sub(Bh)}reflect(e){return this.sub(Bh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bh=new N,Df=new bn,He=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],m=i[5],p=i[8],x=s[0],d=s[3],g=s[6],S=s[1],C=s[4],w=s[7],R=s[2],b=s[5],_=s[8];return r[0]=a*x+o*S+l*R,r[3]=a*d+o*C+l*b,r[6]=a*g+o*w+l*_,r[1]=c*x+h*S+f*R,r[4]=c*d+h*C+f*b,r[7]=c*g+h*w+f*_,r[2]=u*x+m*S+p*R,r[5]=u*d+m*C+p*b,r[8]=u*g+m*w+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*r,m=c*r-a*l,p=t*f+i*u+s*m;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=f*x,e[1]=(s*c-h*i)*x,e[2]=(o*i-s*a)*x,e[3]=u*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=m*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kh.makeScale(e,t)),this}rotate(e){return Ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kh.makeRotation(-e)),this}translate(e,t){return Ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},kh=new He,Uf=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ff=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);it=O0();Cl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{_r===void 0&&(_r=Ha("canvas")),_r.width=e.width,_r.height=e.height;let s=_r.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=_r}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ha("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Qi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Qi(t[i]/255)*255):t[i]=Qi(t[i]);return{data:t,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},B0=0,Or=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=Zr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(zh(s[a].image)):r.push(zh(s[a]))}else r=zh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};k0=0,Vh=new N,wn=class n extends Ni{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Pi,s=Pi,r=sn,a=ss,o=pi,l=An,c=n.DEFAULT_ANISOTROPY,h=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=Zr(),this.name="",this.source=new Or(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vh).x}get height(){return this.source.getSize(Vh).y}get depth(){return this.source.getSize(Vh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Au)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Nr:e.x=e.x-Math.floor(e.x);break;case Pi:e.x=e.x<0?0:1;break;case Al:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Nr:e.y=e.y-Math.floor(e.y);break;case Pi:e.y=e.y<0?0:1;break;case Al:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=Au;wn.DEFAULT_ANISOTROPY=1;mt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=et(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],m=l[5],p=l[9],x=l[2],d=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(p-d)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(p+d)<.1&&Math.abs(c+m+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(c+1)/2,w=(m+1)/2,R=(g+1)/2,b=(h+u)/4,_=(f+x)/4,E=(p+d)/4;return C>w&&C>R?C<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(C),s=b/i,r=_/i):w>R?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=b/s,r=E/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=_/r,s=E/r),this.set(i,s,r,t),this}let S=Math.sqrt((d-p)*(d-p)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(d-p)/S,this.y=(f-x)/S,this.z=(u-h)/S,this.w=Math.acos((c+m+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pl=class extends Ni{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new wn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Or(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Pl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ga=class extends wn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=It,this.minFilter=It,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Il=class extends wn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=It,this.minFilter=It,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ft=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,h,f,u,m,p,x,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,f,u,m,p,x,d)}set(e,t,i,s,r,a,o,l,c,h,f,u,m,p,x,d){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=m,g[7]=p,g[11]=x,g[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/vr.setFromMatrixColumn(e,0).length(),r=1/vr.setFromMatrixColumn(e,1).length(),a=1/vr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,m=a*f,p=o*h,x=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=m+p*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=p+m*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,m=l*f,p=c*h,x=c*f;t[0]=u+x*o,t[4]=p*o-m,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=m*o-p,t[6]=x+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,m=l*f,p=c*h,x=c*f;t[0]=u-x*o,t[4]=-a*f,t[8]=p+m*o,t[1]=m+p*o,t[5]=a*h,t[9]=x-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,m=a*f,p=o*h,x=o*f;t[0]=l*h,t[4]=p*c-m,t[8]=u*c+x,t[1]=l*f,t[5]=x*c+u,t[9]=m*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,m=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=x-u*f,t[8]=p*f+m,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=m*f+p,t[10]=u-x*f}else if(e.order==="XZY"){let u=a*l,m=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+x,t[5]=a*h,t[9]=m*f-p,t[2]=p*f-m,t[6]=o*h,t[10]=x*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(z0,e,V0)}lookAt(e,t,i){let s=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),ys.crossVectors(i,Un),ys.lengthSq()===0&&(Math.abs(i.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),ys.crossVectors(i,Un)),ys.normalize(),Yo.crossVectors(Un,ys),s[0]=ys.x,s[4]=Yo.x,s[8]=Un.x,s[1]=ys.y,s[5]=Yo.y,s[9]=Un.y,s[2]=ys.z,s[6]=Yo.z,s[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],m=i[13],p=i[2],x=i[6],d=i[10],g=i[14],S=i[3],C=i[7],w=i[11],R=i[15],b=s[0],_=s[4],E=s[8],D=s[12],P=s[1],O=s[5],B=s[9],U=s[13],V=s[2],X=s[6],K=s[10],$=s[14],ee=s[3],q=s[7],te=s[11],we=s[15];return r[0]=a*b+o*P+l*V+c*ee,r[4]=a*_+o*O+l*X+c*q,r[8]=a*E+o*B+l*K+c*te,r[12]=a*D+o*U+l*$+c*we,r[1]=h*b+f*P+u*V+m*ee,r[5]=h*_+f*O+u*X+m*q,r[9]=h*E+f*B+u*K+m*te,r[13]=h*D+f*U+u*$+m*we,r[2]=p*b+x*P+d*V+g*ee,r[6]=p*_+x*O+d*X+g*q,r[10]=p*E+x*B+d*K+g*te,r[14]=p*D+x*U+d*$+g*we,r[3]=S*b+C*P+w*V+R*ee,r[7]=S*_+C*O+w*X+R*q,r[11]=S*E+C*B+w*K+R*te,r[15]=S*D+C*U+w*$+R*we,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],m=e[14],p=e[3],x=e[7],d=e[11],g=e[15],S=l*m-c*u,C=o*m-c*f,w=o*u-l*f,R=a*m-c*h,b=a*u-l*h,_=a*f-o*h;return t*(x*S-d*C+g*w)-i*(p*S-d*R+g*b)+s*(p*C-x*R+g*_)-r*(p*w-x*b+d*_)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],m=e[11],p=e[12],x=e[13],d=e[14],g=e[15],S=t*o-i*a,C=t*l-s*a,w=t*c-r*a,R=i*l-s*o,b=i*c-r*o,_=s*c-r*l,E=h*x-f*p,D=h*d-u*p,P=h*g-m*p,O=f*d-u*x,B=f*g-m*x,U=u*g-m*d,V=S*U-C*B+w*O+R*P-b*D+_*E;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/V;return e[0]=(o*U-l*B+c*O)*X,e[1]=(s*B-i*U-r*O)*X,e[2]=(x*_-d*b+g*R)*X,e[3]=(u*b-f*_-m*R)*X,e[4]=(l*P-a*U-c*D)*X,e[5]=(t*U-s*P+r*D)*X,e[6]=(d*w-p*_-g*C)*X,e[7]=(h*_-u*w+m*C)*X,e[8]=(a*B-o*P+c*E)*X,e[9]=(i*P-t*B-r*E)*X,e[10]=(p*b-x*w+g*S)*X,e[11]=(f*w-h*b-m*S)*X,e[12]=(o*D-a*O-l*E)*X,e[13]=(t*O-i*D+s*E)*X,e[14]=(x*C-p*R-d*S)*X,e[15]=(h*R-f*C+u*S)*X,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,u=r*c,m=r*h,p=r*f,x=a*h,d=a*f,g=o*f,S=l*c,C=l*h,w=l*f,R=i.x,b=i.y,_=i.z;return s[0]=(1-(x+g))*R,s[1]=(m+w)*R,s[2]=(p-C)*R,s[3]=0,s[4]=(m-w)*b,s[5]=(1-(u+g))*b,s[6]=(d+S)*b,s[7]=0,s[8]=(p+C)*_,s[9]=(d-S)*_,s[10]=(1-(u+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=vr.set(s[0],s[1],s[2]).length(),o=vr.set(s[4],s[5],s[6]).length(),l=vr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ri.copy(this);let c=1/a,h=1/o,f=1/l;return ri.elements[0]*=c,ri.elements[1]*=c,ri.elements[2]*=c,ri.elements[4]*=h,ri.elements[5]*=h,ri.elements[6]*=h,ri.elements[8]*=f,ri.elements[9]*=f,ri.elements[10]*=f,t.setFromRotationMatrix(ri),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Kn,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(i-s),u=(t+e)/(t-e),m=(i+s)/(i-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===Kn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Dr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Kn,l=!1){let c=this.elements,h=2/(t-e),f=2/(i-s),u=-(t+e)/(t-e),m=-(i+s)/(i-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===Kn)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Dr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},vr=new N,ri=new ft,z0=new N(0,0,0),V0=new N(1,1,1),ys=new N,Yo=new N,Un=new N,Of=new ft,Bf=new bn,es=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-et(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Of.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Of,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bf.setFromEuler(this),this.setFromQuaternion(Bf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};es.DEFAULT_ORDER="XYZ";Br=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},H0=0,kf=new N,yr=new bn,Yi=new ft,Zo=new N,Da=new N,G0=new N,W0=new bn,zf=new N(1,0,0),Vf=new N(0,1,0),Hf=new N(0,0,1),Gf={type:"added"},X0={type:"removed"},Mr={type:"childadded",child:null},Hh={type:"childremoved",child:null},Gh=!0,Wh=!0,Bn=class n extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Zr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new N,t=new es,i=new bn,s=new N(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new He}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=Gh,this.matrixWorldAutoUpdate=Wh,this.matrixWorldNeedsUpdate=!1,this.layers=new Br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.multiply(yr),this}rotateOnWorldAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.premultiply(yr),this}rotateX(e){return this.rotateOnAxis(zf,e)}rotateY(e){return this.rotateOnAxis(Vf,e)}rotateZ(e){return this.rotateOnAxis(Hf,e)}translateOnAxis(e,t){return kf.copy(e).applyQuaternion(this.quaternion),this.position.add(kf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zf,e)}translateY(e){return this.translateOnAxis(Vf,e)}translateZ(e){return this.translateOnAxis(Hf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Zo.copy(e):Zo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(Da,Zo,this.up):Yi.lookAt(Zo,Da,this.up),this.quaternion.setFromRotationMatrix(Yi),s&&(Yi.extractRotation(s.matrixWorld),yr.setFromRotationMatrix(Yi),this.quaternion.premultiply(yr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Fe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gf),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null):Fe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(X0),Hh.child=e,this.dispatchEvent(Hh),Hh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gf),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Da,e,G0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Da,W0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),m=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),m.length>0&&(i.animations=m),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wh=e}};Bn.DEFAULT_UP=new N(0,1,0);qt=class extends Bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},$0={type:"move"},kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let d=t.getJointPose(x,i),g=this._getHandJoint(c,x);d!==null&&(g.matrix.fromArray(d.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=d.radius),g.visible=d!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,p=.005;c.inputState.pinching&&u>m+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=m-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new qt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},$p={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},Xs={h:0,s:0,l:0};$e=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=it.workingColorSpace){if(e=Vu(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Xh(a,r,e+1/3),this.g=Xh(a,r,e),this.b=Xh(a,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=$t){function i(r){r!==void 0&&parseFloat(r)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){let i=$p[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}copyLinearToSRGB(e){return this.r=Ir(e.r),this.g=Ir(e.g),this.b=Ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return it.workingToColorSpace(cn.copy(this),e),Math.round(et(cn.r*255,0,255))*65536+Math.round(et(cn.g*255,0,255))*256+Math.round(et(cn.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(cn.copy(this),t);let i=cn.r,s=cn.g,r=cn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=$t){it.workingToColorSpace(cn.copy(this),e);let t=cn.r,i=cn.g,s=cn.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ai),this.setHSL(ai.h+e,ai.s+t,ai.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ai),e.getHSL(Xs),ai.s===0&&(ai.h=Xs.h),Xs.s===0&&(Xs.h=ai.h);let i=ka(ai.h,Xs.h,t),s=ka(ai.s,Xs.s,t),r=ka(ai.l,Xs.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new $e;$e.NAMES=$p;zr=class extends Bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new es,this.environmentIntensity=1,this.environmentRotation=new es,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},oi=new N,Zi=new N,$h=new N,Ji=new N,Sr=new N,br=new N,Wf=new N,qh=new N,Yh=new N,Zh=new N,Jh=new mt,Kh=new mt,jh=new mt,Wa=class n{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),oi.subVectors(e,t),s.cross(oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){oi.subVectors(s,t),Zi.subVectors(i,t),$h.subVectors(e,t);let a=oi.dot(oi),o=oi.dot(Zi),l=oi.dot($h),c=Zi.dot(Zi),h=Zi.dot($h),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,m=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-m-p,p,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ji.x),l.addScaledVector(a,Ji.y),l.addScaledVector(o,Ji.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Jh.setScalar(0),Kh.setScalar(0),jh.setScalar(0),Jh.fromBufferAttribute(e,t),Kh.fromBufferAttribute(e,i),jh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Jh,r.x),a.addScaledVector(Kh,r.y),a.addScaledVector(jh,r.z),a}static isFrontFacing(e,t,i,s){return oi.subVectors(i,t),Zi.subVectors(e,t),oi.cross(Zi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),oi.cross(Zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Sr.subVectors(s,i),br.subVectors(r,i),qh.subVectors(e,i);let l=Sr.dot(qh),c=br.dot(qh);if(l<=0&&c<=0)return t.copy(i);Yh.subVectors(e,s);let h=Sr.dot(Yh),f=br.dot(Yh);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(Sr,a);Zh.subVectors(e,r);let m=Sr.dot(Zh),p=br.dot(Zh);if(p>=0&&m<=p)return t.copy(r);let x=m*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(br,o);let d=h*p-m*f;if(d<=0&&f-h>=0&&m-p>=0)return Wf.subVectors(r,s),o=(f-h)/(f-h+(m-p)),t.copy(s).addScaledVector(Wf,o);let g=1/(d+x+u);return a=x*g,o=u*g,t.copy(i).addScaledVector(Sr,a).addScaledVector(br,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,li):li.fromBufferAttribute(r,a),li.applyMatrix4(e.matrixWorld),this.expandByPoint(li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Jo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Jo.copy(i.boundingBox)),Jo.applyMatrix4(e.matrixWorld),this.union(Jo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,li),li.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ua),Ko.subVectors(this.max,Ua),wr.subVectors(e.a,Ua),Er.subVectors(e.b,Ua),Tr.subVectors(e.c,Ua),!Qh(q0,wr,Er,Tr,Ko)))return!1;Ms.subVectors(Er,wr),Ss.subVectors(Tr,Er),$s.subVectors(wr,Tr);let t=[0,-Ms.z,Ms.y,0,-Ss.z,Ss.y,0,-$s.z,$s.y,Ms.z,0,-Ms.x,Ss.z,0,-Ss.x,$s.z,0,-$s.x,-Ms.y,Ms.x,0,-Ss.y,Ss.x,0,-$s.y,$s.x,0];return Qh(t,wr,Er,Tr,Ko)?(jo.crossVectors(Ms,Ss),t=[jo.x,jo.y,jo.z],Qh(t,wr,Er,Tr,Ko)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ki=[new N,new N,new N,new N,new N,new N,new N,new N],li=new N,Jo=new xn,wr=new N,Er=new N,Tr=new N,Ms=new N,Ss=new N,$s=new N,Ua=new N,Ko=new N,jo=new N,qs=new N,q0=[1,0,0,0,1,0,0,0,1];Ht=new N,Qo=new We,Y0=0,mn=class extends Ni{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Y0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=kp,this.updateRanges=[],this.gpuType=Rn,this.version=0,this._normalizationScale=e!==void 0?Hu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Qo.fromBufferAttribute(this,t),Qo.applyMatrix3(e),this.setXY(t,Qo.x,Qo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Wp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Xp(e,this.array)}},Xa=class extends mn{constructor(e,t,i){super(new Uint16Array(e),t,i)}},$a=class extends mn{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Gt=class extends mn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Z0=new xn,Fa=new N,eu=new N,Vr=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Z0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fa.subVectors(e,this.center);let t=Fa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Fa,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(eu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fa.copy(e.center).add(eu)),this.expandByPoint(Fa.copy(e.center).sub(eu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},J0=0,Jn=new ft,tu=new Bn,Ar=new N,Fn=new xn,Oa=new xn,Ri=new N,el=new N,tl=new N,En=class n extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=Zr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(v0(e)?$a:Xa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new He().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,i){return Jn.makeTranslation(e,t,i),this.applyMatrix4(Jn),this}scale(e,t,i){return Jn.makeScale(e,t,i),this.applyMatrix4(Jn),this}lookAt(e){return tu.lookAt(e),tu.updateMatrix(),this.applyMatrix4(tu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Gt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(el.addVectors(this.boundingBox.min,Fn.min),tl.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(el),this.boundingBox.expandByPoint(tl)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let i=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Oa.setFromBufferAttribute(o),this.morphTargetsRelative?(el.addVectors(Fn.min,Oa.min),tl.addVectors(Fn.max,Oa.max),Fn.expandByPoint(el),Fn.expandByPoint(tl)):(Fn.expandByPoint(Oa.min),Fn.expandByPoint(Oa.max))}Fn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Ri.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ri));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ri.fromBufferAttribute(o,c),l&&(Ar.fromBufferAttribute(e,c),Ri.add(Ar)),s=Math.max(s,i.distanceToSquared(Ri))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new mn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new N,l[D]=new N;let h=new N,f=new N,u=new N,m=new We,p=new We,x=new We,d=new N,g=new N;function S(D,P,O){c[D]=c[P]=c[O]=1,h.fromBufferAttribute(i,D),f.fromBufferAttribute(i,P),u.fromBufferAttribute(i,O),m.fromBufferAttribute(r,D),p.fromBufferAttribute(r,P),x.fromBufferAttribute(r,O),f.sub(h),u.sub(h),p.sub(m),x.sub(m);let B=1/(p.x*x.y-x.x*p.y);isFinite(B)&&(d.copy(f).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(B),g.copy(u).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(B),o[D].add(d),o[P].add(d),o[O].add(d),l[D].add(g),l[P].add(g),l[O].add(g))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let D=0,P=C.length;D<P;++D){let O=C[D],B=O.start,U=O.count;for(let V=B,X=Math.min(e.count,B+U);V<X;V+=3)S(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let w=new N,R=new N,b=new N,_=new N;function E(D){b.fromBufferAttribute(s,D),_.copy(b);let P=o[D];w.copy(P),w.sub(b.multiplyScalar(b.dot(P))).normalize(),w.lengthSq()===0&&(Math.abs(_.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(_,w).normalize()),R.crossVectors(_,P);let B=R.dot(l[D])<0?-1:1;a.setXYZW(D,w.x,w.y,w.z,B)}for(let D=0,P=i.count;D<P;++D)c[D]&&E(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new mn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,m=i.count;u<m;u++)i.setXYZ(u,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,f=new N;if(e)for(let u=0,m=e.count;u<m;u+=3){let p=e.getX(u+0),x=e.getX(u+1),d=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,d),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,d),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(d,c.x,c.y,c.z)}else for(let u=0,m=t.count;u<m;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ri.fromBufferAttribute(e,t),Ri.normalize(),e.setXYZ(t,Ri.x,Ri.y,Ri.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),m=0,p=0;for(let x=0,d=l.length;x<d;x++){o.isInterleavedBufferAttribute?m=l[x]*o.data.stride+o.offset:m=l[x]*h;for(let g=0;g<h;g++)u[p++]=c[m++]}return new mn(u,h,f)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],m=e(u,i);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let m=c[f];h.push(m.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},nu=new N,K0=new N,j0=new He,On=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=nu.subVectors(i,t).cross(K0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(nu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||j0.getNormalMatrix(e),s=this.coplanarPoint(nu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Q0=0,Di=class extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=Zr(),this.name="",this.type="Material",this.blending=qr,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_u,this.blendDst=vu,this.blendEquation=Qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Np,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yl,this.stencilZFail=yl,this.stencilZPass=yl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new $e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new On().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new We().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new We().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ji=new N,iu=new N,nl=new N,il=new N,qa=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ji.copy(this.origin).addScaledVector(this.direction,t),ji.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){iu.copy(e).add(t).multiplyScalar(.5),nl.copy(t).sub(e).normalize(),il.copy(this.origin).sub(iu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(nl),o=il.dot(this.direction),l=-il.dot(nl),c=il.lengthSq(),h=Math.abs(1-a*a),f,u,m,p;if(h>0)if(f=a*l-o,u=a*o-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let x=1/h;f*=x,u*=x,m=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),m=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(iu).addScaledVector(nl,u),m}intersectSphere(e,t){if(e.radius<0)return null;ji.subVectors(e.center,this.origin);let i=ji.dot(this.direction),s=ji.dot(ji)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ji)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,m=e.z-a.z,p=t.x-a.x,x=t.y-a.y,d=t.z-a.z,g=i.x-a.x,S=i.y-a.y,C=i.z-a.z,w=Math.abs(l),R=Math.abs(c),b=Math.abs(h),_,E,D,P,O,B,U,V,X,K,$,ee;if(w>=R&&w>=b?(D=l,B=f,X=p,ee=g,l>=0?(_=c,E=h,P=u,O=m,U=x,V=d,K=S,$=C):(_=h,E=c,P=m,O=u,U=d,V=x,K=C,$=S)):R>=b?(D=c,B=u,X=x,ee=S,c>=0?(_=h,E=l,P=m,O=f,U=d,V=p,K=C,$=g):(_=l,E=h,P=f,O=m,U=p,V=d,K=g,$=C)):(D=h,B=m,X=d,ee=C,h>=0?(_=l,E=c,P=f,O=u,U=p,V=x,K=g,$=S):(_=c,E=l,P=u,O=f,U=x,V=p,K=S,$=g)),D===0)return null;let q=_/D,te=E/D,we=1/D,Te=P-q*B,Qe=O-te*B,j=U-q*X,Me=V-te*X,Re=K-q*ee,Ue=$-te*ee,Se=Re*Me-Ue*j,Xe=Te*Ue-Qe*Re,kt=j*Qe-Me*Te;if(s){if(Se<0||Xe<0||kt<0)return null}else if((Se<0||Xe<0||kt<0)&&(Se>0||Xe>0||kt>0))return null;let Oe=Se+Xe+kt;if(Oe===0)return null;let dt=we*(Se*B+Xe*X+kt*ee);return(Oe>0?dt<0:dt>0)?null:this.at(dt/Oe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ll=class extends Di{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new es,this.combine=yu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Xf=new ft,Ys=new qa,sl=new Vr,$f=new N,rl=new N,al=new N,ol=new N,qf=new N,Yf=new N,Zf=new N,ll=new We,cl=new We,hl=new We,su=new mt,ul=new mt,Jf=new N,dl=new N,Ft=class extends Bn{constructor(e=new En,t=new Ll){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){ul.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(su.fromBufferAttribute(a[c],t),o?ul.addScaledVector(su,f):ul.addScaledVector(su.sub(i),f))}i.add(ul)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),sl.copy(i.boundingSphere),sl.applyMatrix4(r),Ys.copy(e.ray).recast(e.near),!(sl.containsPoint(Ys.origin)===!1&&(Ys.intersectSphere(sl,$f)===null||Ys.origin.distanceToSquared($f)>(e.far-e.near)**2))&&(Xf.copy(r).invert(),Ys.copy(e.ray).applyMatrix4(Xf),!(i.boundingBox!==null&&Ys.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ys)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let d=u[p],g=a[d.materialIndex],S=Math.max(d.start,m.start),C=Math.min(o.count,Math.min(d.start+d.count,m.start+m.count));for(let w=S,R=C;w<R;w+=3){let b=o.getX(w),_=o.getX(w+1),E=o.getX(w+2);s=fl(this,g,e,i,c,h,f,b,_,E),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let p=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);for(let d=p,g=x;d<g;d+=3){let S=o.getX(d),C=o.getX(d+1),w=o.getX(d+2);s=fl(this,a,e,i,c,h,f,S,C,w),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let d=u[p],g=a[d.materialIndex],S=Math.max(d.start,m.start),C=Math.min(l.count,Math.min(d.start+d.count,m.start+m.count));for(let w=S,R=C;w<R;w+=3){let b=w,_=w+1,E=w+2;s=fl(this,g,e,i,c,h,f,b,_,E),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let p=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let d=p,g=x;d<g;d+=3){let S=d,C=d+1,w=d+2;s=fl(this,a,e,i,c,h,f,S,C,w),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};Hr=class extends wn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=It,h=It,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Zs=new Vr,tx=new We(.5,.5),pl=new N,Es=class{constructor(e=new On,t=new On,i=new On,s=new On,r=new On,a=new On){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Kn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],m=r[7],p=r[8],x=r[9],d=r[10],g=r[11],S=r[12],C=r[13],w=r[14],R=r[15];if(s[0].setComponents(c-a,m-h,g-p,R-S).normalize(),s[1].setComponents(c+a,m+h,g+p,R+S).normalize(),s[2].setComponents(c+o,m+f,g+x,R+C).normalize(),s[3].setComponents(c-o,m-f,g-x,R-C).normalize(),i)s[4].setComponents(l,u,d,w).normalize(),s[5].setComponents(c-l,m-u,g-d,R-w).normalize();else if(s[4].setComponents(c-l,m-u,g-d,R-w).normalize(),t===Kn)s[5].setComponents(c+l,m+u,g+d,R+w).normalize();else if(t===Dr)s[5].setComponents(l,u,d,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zs)}intersectsSprite(e){Zs.center.set(0,0,0);let t=tx.distanceTo(e.center);return Zs.radius=.7071067811865476+t,Zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(pl.x=s.normal.x>0?e.max.x:e.min.x,pl.y=s.normal.y>0?e.max.y:e.min.y,pl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(pl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Kf=new ft,Nl=class n{constructor(){this.coordinateSystem=Kn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Kf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Es),i[s].setFromProjectionMatrix(Kf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Es),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}},Ya=class extends wn{constructor(e=[],t=is,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hi=class extends wn{constructor(e,t,i=di,s,r,a,o=It,l=It,c,h=Li,f=1){if(h!==Li&&h!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Or(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Za=class extends hi{constructor(e,t=di,i=is,s,r,a=It,o=It,l,c=Li){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ja=class extends wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Gr=class n extends En{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,m=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,s,a,2),p("x","z","y",1,-1,e,i,-t,s,a,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Gt(c,3)),this.setAttribute("normal",new Gt(h,3)),this.setAttribute("uv",new Gt(f,2));function p(x,d,g,S,C,w,R,b,_,E,D){let P=w/_,O=R/E,B=w/2,U=R/2,V=b/2,X=_+1,K=E+1,$=0,ee=0,q=new N;for(let te=0;te<K;te++){let we=te*O-U;for(let Te=0;Te<X;Te++){let Qe=Te*P-B;q[x]=Qe*S,q[d]=we*C,q[g]=V,c.push(q.x,q.y,q.z),q[x]=0,q[d]=0,q[g]=b>0?1:-1,h.push(q.x,q.y,q.z),f.push(Te/_),f.push(1-te/E),$+=1}}for(let te=0;te<E;te++)for(let we=0;we<_;we++){let Te=u+we+X*te,Qe=u+we+X*(te+1),j=u+(we+1)+X*(te+1),Me=u+(we+1)+X*te;l.push(Te,Qe,Me),l.push(Qe,j,Me),ee+=6}o.addGroup(m,ee,D),m+=ee,u+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ka=class n extends En{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],m=[],p=0,x=[],d=i/2,g=0;S(),a===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(h),this.setAttribute("position",new Gt(f,3)),this.setAttribute("normal",new Gt(u,3)),this.setAttribute("uv",new Gt(m,2));function S(){let w=new N,R=new N,b=0,_=(t-e)/i;for(let E=0;E<=r;E++){let D=[],P=E/r,O=P*(t-e)+e;for(let B=0;B<=s;B++){let U=B/s,V=U*l+o,X=Math.sin(V),K=Math.cos(V);R.x=O*X,R.y=-P*i+d,R.z=O*K,f.push(R.x,R.y,R.z),w.set(X,_,K).normalize(),u.push(w.x,w.y,w.z),m.push(U,1-P),D.push(p++)}x.push(D)}for(let E=0;E<s;E++)for(let D=0;D<r;D++){let P=x[D][E],O=x[D+1][E],B=x[D+1][E+1],U=x[D][E+1];(e>0||D!==0)&&(h.push(P,O,U),b+=3),(t>0||D!==r-1)&&(h.push(O,B,U),b+=3)}c.addGroup(g,b,0),g+=b}function C(w){let R=p,b=new We,_=new N,E=0,D=w===!0?e:t,P=w===!0?1:-1;for(let B=1;B<=s;B++)f.push(0,d*P,0),u.push(0,P,0),m.push(.5,.5),p++;let O=p;for(let B=0;B<=s;B++){let V=B/s*l+o,X=Math.cos(V),K=Math.sin(V);_.x=D*K,_.y=d*P,_.z=D*X,f.push(_.x,_.y,_.z),u.push(0,P,0),b.x=X*.5+.5,b.y=K*.5*P+.5,m.push(b.x,b.y),p++}for(let B=0;B<s;B++){let U=R+B,V=O+B;w===!0?h.push(V,V+1,U):h.push(V+1,V,U),E+=3}c.addGroup(g,E,w===!0?1:2),g+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ts=class n extends En{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,f=e/o,u=t/l,m=[],p=[],x=[],d=[];for(let g=0;g<h;g++){let S=g*u-a;for(let C=0;C<c;C++){let w=C*f-r;p.push(w,-S,0),x.push(0,0,1),d.push(C/o),d.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<o;S++){let C=S+c*g,w=S+c*(g+1),R=S+1+c*(g+1),b=S+1+c*g;m.push(C,w,b),m.push(w,R,b)}this.setIndex(m),this.setAttribute("position",new Gt(p,3)),this.setAttribute("normal",new Gt(x,3)),this.setAttribute("uv",new Gt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},ja=class extends Di{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new $e(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};Nc={clone:tr,merge:un},ix=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hn=class extends Di{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ix,this.fragmentShader=sx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=tr(e.uniforms),this.uniformsGroups=nx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new $e().setHex(s.value);break;case"v2":this.uniforms[i].value=new We().fromArray(s.value);break;case"v3":this.uniforms[i].value=new N().fromArray(s.value);break;case"v4":this.uniforms[i].value=new mt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new He().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ft().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Dl=class extends hn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Wr=class extends Di{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fo,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new es,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Qa=class extends Di{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fo,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},Ul=class extends Di{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ip,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fl=class extends Di{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Ts=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ol=class extends Ts{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ou,endingEnd:ou}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case lu:r=e,o=2*t-i;break;case cu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case lu:a=e,l=2*i-t;break;case cu:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,m=this._weightNext,p=(i-t)/(s-t),x=p*p,d=x*p,g=-u*d+2*u*x-u*p,S=(1+u)*d+(-1.5-2*u)*x+(-.5+u)*p+1,C=(-1-m)*d+(1.5+m)*x+.5*p,w=m*d-m*x;for(let R=0;R!==o;++R)r[R]=g*a[h+R]+S*a[c+R]+C*a[l+R]+w*a[f+R];return r}},Bl=class extends Ts{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},kl=class extends Ts{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},zl=class extends Ts{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(i-t)/(s-t),x=1-p;for(let d=0;d!==o;++d)r[d]=a[c+d]*x+a[l+d]*p;return r}let u=o*2,m=e-1;for(let p=0;p!==o;++p){let x=a[c+p],d=a[l+p],g=m*u+p*2,S=f[g],C=f[g+1],w=e*u+p*2,R=h[w],b=h[w+1],_=ax(i,t,S,R,s);r[p]=qp(_,x,C,b,d)}return r}};kn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Rr(t,this.TimeBufferType),this.values=Rr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Rr(e.times,Array),values:Rr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),ml(e.settings)&&(i.settings={inTangents:Rr(e.settings.inTangents,Array),outTangents:Rr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new zl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case za:t=this.InterpolantFactoryMethodDiscrete;break;case Rl:t=this.InterpolantFactoryMethodLinear;break;case vl:t=this.InterpolantFactoryMethodSmooth;break;case au:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ze("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return za;case this.InterpolantFactoryMethodLinear:return Rl;case this.InterpolantFactoryMethodSmooth:return vl;case this.InterpolantFactoryMethodBezier:return au}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;ml(this.settings)&&(Qf(this.settings.inTangents,e),Qf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;ml(this.settings)&&(ep(this.settings.inTangents,e),ep(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Fe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Fe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Fe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Fe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&M0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Fe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===vl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*i,u=f-i,m=f+i;for(let p=0;p!==i;++p){let x=t[f+p];if(x!==t[u+p]||x!==t[m+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*i,u=a*i;for(let m=0;m!==i;++m)t[u+m]=t[f+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,ml(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=Rl;As=class extends kn{constructor(e,t,i){super(e,t,i)}};As.prototype.ValueTypeName="bool";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=za;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;Vl=class extends kn{constructor(e,t,i,s){super(e,t,i,s)}};Vl.prototype.ValueTypeName="color";Hl=class extends kn{constructor(e,t,i,s){super(e,t,i,s)}};Hl.prototype.ValueTypeName="number";Gl=class extends Ts{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)bn.slerpFlat(r,0,a,c-o,a,c,l);return r}},eo=class extends kn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Gl(this.times,this.values,this.getValueSize(),e)}};eo.prototype.ValueTypeName="quaternion";eo.prototype.InterpolantFactoryMethodSmooth=void 0;Rs=class extends kn{constructor(e,t,i){super(e,t,i)}};Rs.prototype.ValueTypeName="string";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=za;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;Wl=class extends kn{constructor(e,t,i,s){super(e,t,i,s)}};Wl.prototype.ValueTypeName="vector";Xl=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let m=c[f],p=c[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Yp=new Xl,$l=class{constructor(e){this.manager=e!==void 0?e:Yp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};$l.DEFAULT_MATERIAL_NAME="__DEFAULT";ql=class extends Bn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ru=new ft,tp=new N,np=new N,Yl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new We(512,512),this.mapType=An,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Es,this._frameExtents=new We(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;tp.setFromMatrixPosition(e.matrixWorld),t.position.copy(tp),np.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(np),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){ru.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(ru,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Dr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ru)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},gl=new N,xl=new bn,Ci=new N,to=class extends Bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(gl,xl,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gl,xl,Ci.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(gl,xl,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gl,xl,Ci.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},bs=new N,ip=new We,sp=new We,pn=class extends to{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ba*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fr*2*Math.atan(Math.tan(Ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bs.x,bs.y).multiplyScalar(-e/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(bs.x,bs.y).multiplyScalar(-e/bs.z)}getViewSize(e,t){return this.getViewBounds(e,ip,sp),t.subVectors(sp,ip)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ba*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ns=class extends to{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},hu=class extends Yl{constructor(){super(new ns(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Js=class extends ql{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bn.DEFAULT_UP),this.updateMatrix(),this.target=new Bn,this.shadow=new hu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Cr=-90,Pr=1,Xr=class extends Bn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(Cr,Pr,e,t);s.layers=this.layers,this.add(s);let r=new pn(Cr,Pr,e,t);r.layers=this.layers,this.add(r);let a=new pn(Cr,Pr,e,t);a.layers=this.layers,this.add(a);let o=new pn(Cr,Pr,e,t);o.layers=this.layers,this.add(o);let l=new pn(Cr,Pr,e,t);l.layers=this.layers,this.add(l);let c=new pn(Cr,Pr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Kn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Dr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,m),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Zl=class extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Xu="\\[\\]\\.:\\/",ox=new RegExp("["+Xu+"]","g"),$u="[^"+Xu+"]",lx="[^"+Xu.replace("\\.","")+"]",cx=/((?:WC+[\/:])*)/.source.replace("WC",$u),hx=/(WCOD+)?/.source.replace("WCOD",lx),ux=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$u),dx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$u),fx=new RegExp("^"+cx+hx+ux+dx+"$"),px=["material","materials","bones","map"],_l=["__proto__","constructor","prototype"],uu=class{constructor(e,t,i){let s=i||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},wt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ox,"")}static parseTrackName(e){let t=fx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);px.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(_l.includes(i)||_l.includes(t.objectIndex)||_l.includes(s)||_l.includes(r)){Fe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Fe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Fe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=uu;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];ub=new Float32Array(1),rp=new ft,no=class{constructor(e,t,i=0,s=1/0){this.ray=new qa(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Br,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Fe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return rp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rp),this}intersectObject(e,t=!0,i=[]){return du(e,this,i,t),i.sort(ap),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)du(e[s],this,i,t);return i.sort(ap),i}};fu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function gm(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function xx(n){let e=new WeakMap;function t(l,c){let h=l.array,f=l.usage,u=h.byteLength,m=n.createBuffer();n.bindBuffer(c,m),n.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let f=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,f);else{u.sort(s);let m=0;for(let p=1;p<u.length;p++){let x=u[m],d=u[p];d.start<=x.start+x.count+1?x.count=Math.max(x.count,d.start+d.count-x.start):(++m,u[m]=d)}u.length=m+1;for(let p=0,x=u.length;p<x;p++){let d=u[p];n.bufferSubData(h,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}function Oc(n,e,t){return new xo(n,{minFilter:ss,generateMipmaps:e,type:fi,colorSpace:ci,depthBuffer:t})}function Kr(n,e,t){return new hn({name:n,uniforms:e,vertexShader:qe.cube_vert,fragmentShader:t,side:_n,blending:js,depthTest:!1,depthWrite:!1})}function Zp(n){return Kr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Jp(n){return Kr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function Qv(){return Kr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function ty(n,e,t,i,s,r){let a=new $e(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,m=new WeakMap,p=null;function x(R){let b=R.isScene===!0?R.background:null;if(b&&b.isTexture){let _=b.mapping;(_===is||_===Cs||_===so||_===ro)&&R.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=d(R):b=e.get(b)}return b}function d(R){let b=R.background,_=m.get(R);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},m.set(R,_));let E=R.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==E){let D=b.image;if(!(D&&(b.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;p===null&&(p=new Ku(n)),_.renderTarget=p.fromTexture(b,E,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=E}return _.renderTarget.texture}function g(R){let b=!1,_=x(R);_===null?C(a,o):_&&_.isColor&&(C(_,1),b=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(R,b){let _=x(b);_&&_.isCubeTexture?(c===void 0&&(c=new Ft(new Gr(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:tr(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,D,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ey.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(xm),c.material.toneMapped=it.getTransfer(_.colorSpace)!==ht,(h!==_||f!==_.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,u=n.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ft(new ts(2,2),new hn({name:"BackgroundMaterial",uniforms:tr(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=it.getTransfer(_.colorSpace)!==ht,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,u=n.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function C(R,b){R.getRGB(Dc,Wu(n)),t.buffers.color.setClear(Dc.r,Dc.g,Dc.b,b,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(R,b=1){a.set(R),o=b,C(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,C(a,o)},render:g,addToRenderList:S,dispose:w}}function ny(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(O,B,U,V,X){let K=!1,$=f(O,V,U,B);r!==$&&(r=$,c(r.object)),K=m(O,V,U,X),K&&p(O,V,U,X),X!==null&&e.update(X,n.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,w(O,B,U,V),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return n.createVertexArray()}function c(O){return n.bindVertexArray(O)}function h(O){return n.deleteVertexArray(O)}function f(O,B,U,V){let X=V.wireframe===!0,K=i[B.id];K===void 0&&(K={},i[B.id]=K);let $=O.isInstancedMesh===!0?O.id:0,ee=K[$];ee===void 0&&(ee={},K[$]=ee);let q=ee[U.id];q===void 0&&(q={},ee[U.id]=q);let te=q[X];return te===void 0&&(te=u(l()),q[X]=te),te}function u(O){let B=[],U=[],V=[];for(let X=0;X<t;X++)B[X]=0,U[X]=0,V[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:U,attributeDivisors:V,object:O,attributes:{},index:null}}function m(O,B,U,V){let X=r.attributes,K=B.attributes,$=0,ee=U.getAttributes();for(let q in ee)if(ee[q].location>=0){let we=X[q],Te=K[q];if(Te===void 0&&(q==="instanceMatrix"&&O.instanceMatrix&&(Te=O.instanceMatrix),q==="instanceColor"&&O.instanceColor&&(Te=O.instanceColor)),we===void 0||we.attribute!==Te||Te&&we.data!==Te.data)return!0;$++}return r.attributesNum!==$||r.index!==V}function p(O,B,U,V){let X={},K=B.attributes,$=0,ee=U.getAttributes();for(let q in ee)if(ee[q].location>=0){let we=K[q];we===void 0&&(q==="instanceMatrix"&&O.instanceMatrix&&(we=O.instanceMatrix),q==="instanceColor"&&O.instanceColor&&(we=O.instanceColor));let Te={};Te.attribute=we,we&&we.data&&(Te.data=we.data),X[q]=Te,$++}r.attributes=X,r.attributesNum=$,r.index=V}function x(){let O=r.newAttributes;for(let B=0,U=O.length;B<U;B++)O[B]=0}function d(O){g(O,0)}function g(O,B){let U=r.newAttributes,V=r.enabledAttributes,X=r.attributeDivisors;U[O]=1,V[O]===0&&(n.enableVertexAttribArray(O),V[O]=1),X[O]!==B&&(n.vertexAttribDivisor(O,B),X[O]=B)}function S(){let O=r.newAttributes,B=r.enabledAttributes;for(let U=0,V=B.length;U<V;U++)B[U]!==O[U]&&(n.disableVertexAttribArray(U),B[U]=0)}function C(O,B,U,V,X,K,$){$===!0?n.vertexAttribIPointer(O,B,U,X,K):n.vertexAttribPointer(O,B,U,V,X,K)}function w(O,B,U,V){x();let X=V.attributes,K=U.getAttributes(),$=B.defaultAttributeValues;for(let ee in K){let q=K[ee];if(q.location>=0){let te=X[ee];if(te===void 0&&(ee==="instanceMatrix"&&O.instanceMatrix&&(te=O.instanceMatrix),ee==="instanceColor"&&O.instanceColor&&(te=O.instanceColor)),te!==void 0){let we=te.normalized,Te=te.itemSize,Qe=e.get(te);if(Qe===void 0)continue;let j=Qe.buffer,Me=Qe.type,Re=Qe.bytesPerElement,Ue=Me===n.INT||Me===n.UNSIGNED_INT||te.gpuType===Kl;if(te.isInterleavedBufferAttribute){let Se=te.data,Xe=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,kt=te.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let Oe=0;Oe<q.locationSize;Oe++)g(q.location+Oe,Se.meshPerAttribute);O.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let Oe=0;Oe<q.locationSize;Oe++)d(q.location+Oe);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Oe=0;Oe<q.locationSize;Oe++)C(q.location+Oe,Te/q.locationSize,Me,we,Xe*Re,(kt+Te/q.locationSize*Oe)*Re,Ue)}else{if(te.isInstancedBufferAttribute){for(let Se=0;Se<q.locationSize;Se++)g(q.location+Se,te.meshPerAttribute);O.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Se=0;Se<q.locationSize;Se++)d(q.location+Se);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Se=0;Se<q.locationSize;Se++)C(q.location+Se,Te/q.locationSize,Me,we,Te*Re,Te/q.locationSize*Se*Re,Ue)}}else if($!==void 0){let we=$[ee];if(we!==void 0)switch(we.length){case 2:n.vertexAttrib2fv(q.location,we);break;case 3:n.vertexAttrib3fv(q.location,we);break;case 4:n.vertexAttrib4fv(q.location,we);break;default:n.vertexAttrib1fv(q.location,we)}}}}S()}function R(){D();for(let O in i){let B=i[O];for(let U in B){let V=B[U];for(let X in V){let K=V[X];for(let $ in K)h(K[$].object),delete K[$];delete V[X]}}delete i[O]}}function b(O){if(i[O.id]===void 0)return;let B=i[O.id];for(let U in B){let V=B[U];for(let X in V){let K=V[X];for(let $ in K)h(K[$].object),delete K[$];delete V[X]}}delete i[O.id]}function _(O){for(let B in i){let U=i[B];for(let V in U){let X=U[V];if(X[O.id]===void 0)continue;let K=X[O.id];for(let $ in K)h(K[$].object),delete K[$];delete X[O.id]}}}function E(O){for(let B in i){let U=i[B],V=O.isInstancedMesh===!0?O.id:0,X=U[V];if(X!==void 0){for(let K in X){let $=X[K];for(let ee in $)h($[ee].object),delete $[ee];delete X[K]}delete U[V],Object.keys(U).length===0&&delete i[B]}}}function D(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:P,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfObject:E,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:d,disableUnusedAttributes:S}}function iy(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function sy(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==pi&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let E=_===fi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==An&&_!==Rn&&!E&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ze("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:d,maxAttributes:g,maxVertexUniforms:S,maxVaryings:C,maxFragmentUniforms:w,maxSamples:R,samples:b}}function ry(n){let e=this,t=null,i=0,s=!1,r=!1,a=new On,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||i!==0||s;return s=u,i=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,m){let p=f.clippingPlanes,x=f.clipIntersection,d=f.clipShadows,g=n.get(f);if(!s||p===null||p.length===0||r&&!d)r?h(null):c();else{let S=r?0:i,C=S*4,w=g.clippingState||null;l.value=w,w=h(p,u,C,m);for(let R=0;R!==C;++R)w[R]=t[R];g.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,u,m,p){let x=f!==null?f.length:0,d=null;if(x!==0){if(d=l.value,p!==!0||d===null){let g=m+x*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(d===null||d.length<g)&&(d=new Float32Array(g));for(let C=0,w=m;C!==x;++C,w+=4)a.copy(f[C]).applyMatrix4(S,o),a.normal.toArray(d,w),d[w+3]=a.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,d}}function uy(){return Kr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_m}u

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
	`)}function dy(){return Kr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vm}},`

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
	`)}function fy(){return Kr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${oy}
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
	`)}function py(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,m=!1){return u==null?null:m?a(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===so||m===ro)if(e.has(u)){let p=e.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new xo(p.height);return x.fromEquirectangularTexture(n,u),e.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,p=m===so||m===ro,x=m===is||m===Cs;if(p||x){let d=t.get(u),g=d!==void 0?d.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new Bc(n)),d=p?i.fromEquirectangular(u,d):i.fromCubemap(u,d),d.texture.pmremVersion=u.pmremVersion,t.set(u,d),d.texture;if(d!==void 0)return d.texture;{let S=u.image;return p&&S&&S.height>0||x&&S&&l(S)?(i===null&&(i=new Bc(n)),d=p?i.fromEquirectangular(u):i.fromCubemap(u),d.texture.pmremVersion=u.pmremVersion,t.set(u,d),u.addEventListener("dispose",h),d.texture):null}}}return u}function o(u,m){return m===so?u.mapping=is:m===ro&&(u.mapping=Cs),u}function l(u){let m=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&m++;return m===p}function c(u){let m=u.target;m.removeEventListener("dispose",c);let p=e.get(m);p!==void 0&&(e.delete(m),p.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let p=t.get(m);p!==void 0&&(t.delete(m),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function my(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ii("WebGLRenderer: "+i+" extension not supported."),s}}}function gy(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let d in p.attributes)e.remove(p.attributes[d]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let d in x)e.update(x[d],n.ARRAY_BUFFER)}function f(p){let x=p.index,d=p.attributes.position,g=0;if(d===void 0)return;let S=x!==null?x.count:d.count-1,C=d.count>=65535?$a:Xa,w=new C(Math.ceil(S/3)*6,1),R=w.array;if(x!==null){let _=x.array;g=x.version;for(let E=0,D=0;E<S;E+=3){let P=_[E+0],O=_[E+1],B=_[E+2];R[D++]=P,R[D++]=O,R[D++]=O,R[D++]=B,R[D++]=B,R[D++]=P}}else{g=d.version;for(let _=0,E=0;_<S;_+=3){let D=_+0,P=_+1,O=_+2;R[E++]=D,R[E++]=P,R[E++]=P,R[E++]=O,R[E++]=O,R[E++]=D}}w.version=g;let b=r.get(p);b&&e.remove(b),r.set(p,w)}function u(p){let x=r.get(p);if(x){let d=p.index;d!==null&&x.version<d.version&&f(p)}else f(p);return r.get(p)}function m(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:m}}function xy(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*a),t.update(u,i,1)}function c(f,u,m){m!==0&&(n.drawElementsInstanced(i,u,r,f*a,m),t.update(u,i,m))}function h(f,u,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,m);let x=0;for(let d=0;d<m;d++)x+=u[d];t.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function _y(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Fe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function vy(n,e,t){let i=new WeakMap,s=new mt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let D=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let m=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],C=0;m===!0&&(C=1),p===!0&&(C=2),x===!0&&(C=3);let w=o.attributes.position.count*C,R=1;w>e.maxTextureSize&&(R=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let b=new Float32Array(w*R*4*f),_=new Ga(b,w,R,f);_.type=Rn,_.needsUpdate=!0;let E=C*4;for(let P=0;P<f;P++){let O=d[P],B=g[P],U=S[P],V=w*R*4*P;for(let X=0;X<O.count;X++){let K=X*E;m===!0&&(s.fromBufferAttribute(O,X),b[V+K+0]=s.x,b[V+K+1]=s.y,b[V+K+2]=s.z,b[V+K+3]=0),p===!0&&(s.fromBufferAttribute(B,X),b[V+K+4]=s.x,b[V+K+5]=s.y,b[V+K+6]=s.z,b[V+K+7]=0),x===!0&&(s.fromBufferAttribute(U,X),b[V+K+8]=s.x,b[V+K+9]=s.y,b[V+K+10]=s.z,b[V+K+11]=U.itemSize===4?s.w:1)}}u={count:f,texture:_,size:new We(w,R)},i.set(o,u),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let p=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function yy(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}function Sy(n,e,t,i,s,r){let a=new gn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new En;h.setAttribute("position",new Gt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Gt([0,2,0,0,2,0],2));let f=new Dl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ft(h,f),m=new ns(-1,1,1,-1,0,1),p=null,x=null,d=!1,g,S=null,C=[],w=!1,R=performance.now();this.setSize=function(b,_){a.setSize(b,_),o!==null&&o.setSize(b,_),l!==null&&l.setSize(b,_);for(let E=0;E<C.length;E++){let D=C[E];D.setSize&&D.setSize(b,_)}},this.setEffects=function(b){C=b,w=C.length>0&&C[0].isRenderPass===!0;let _=a.width,E=a.height;C.length>0&&o===null&&(o=new gn(_,E,{type:fi,depthBuffer:!1,stencilBuffer:!1}),l=new gn(_,E,{type:fi,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&C.some(P=>P.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new hi(_,E),r===!0&&(c.format=Fi,c.type=er)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let P=0;P<C.length;P++){let O=C[P];O.setSize&&O.setSize(_,E),D&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(b,_){if(d||b.toneMapping===Ui&&C.length===0)return!1;if(S=_,_!==null){let E=_.width,D=_.height;(a.width!==E||a.height!==D)&&this.setSize(E,D)}return w===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=Ui,!0},this.hasRenderPass=function(){return w},this.end=function(b){b.toneMapping=g,d=!0;let _=performance.now(),E=(_-R)/1e3;R=_;let D=a,P=o;for(let O=0;O<C.length;O++){let B=C[O];B.enabled!==!1&&(B.render(b,P,D,E),B.needsSwap!==!1&&(D=P,P=P===o?l:o))}if(p!==b.outputColorSpace||x!==b.toneMapping){p=b.outputColorSpace,x=b.toneMapping,f.defines={},it.getTransfer(p)===ht&&(f.defines.SRGB_TRANSFER="");let O=My[x];O&&(f.defines[O]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=D.texture,b.setRenderTarget(S),b.render(u,m),S=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}function jr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Qp[s];if(r===void 0&&(r=new Float32Array(s),Qp[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Yt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function zc(n,e){let t=em[e];t===void 0&&(t=new Int32Array(e),em[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function by(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function wy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2fv(this.addr,e),Zt(t,e)}}function Ey(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;n.uniform3fv(this.addr,e),Zt(t,e)}}function Ty(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4fv(this.addr,e),Zt(t,e)}}function Ay(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,i))return;im.set(i),n.uniformMatrix2fv(this.addr,!1,im),Zt(t,i)}}function Ry(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,i))return;nm.set(i),n.uniformMatrix3fv(this.addr,!1,nm),Zt(t,i)}}function Cy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,i))return;tm.set(i),n.uniformMatrix4fv(this.addr,!1,tm),Zt(t,i)}}function Py(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Iy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2iv(this.addr,e),Zt(t,e)}}function Ly(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3iv(this.addr,e),Zt(t,e)}}function Ny(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4iv(this.addr,e),Zt(t,e)}}function Dy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Uy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2uiv(this.addr,e),Zt(t,e)}}function Fy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3uiv(this.addr,e),Zt(t,e)}}function Oy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4uiv(this.addr,e),Zt(t,e)}}function Vc(n){return n.version===0&&(n.compareFunction=Bu,n.needsUpdate=!0),n}function By(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Vc(Mm):r=ym,t.setTexture2D(e||r,s)}function ky(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||wm,s)}function zy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Vc(Sm):r=Em,t.setTextureCube(e||r,s)}function Vy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||bm,s)}function Hy(n){switch(n){case 5126:return by;case 35664:return wy;case 35665:return Ey;case 35666:return Ty;case 35674:return Ay;case 35675:return Ry;case 35676:return Cy;case 5124:case 35670:return Py;case 35667:case 35671:return Iy;case 35668:case 35672:return Ly;case 35669:case 35673:return Ny;case 5125:return Dy;case 36294:return Uy;case 36295:return Fy;case 36296:return Oy;case 35678:case 36198:case 36298:case 36306:case 35682:return By;case 35679:case 36299:case 36307:return ky;case 35680:case 36300:case 36308:case 36293:return zy;case 36289:case 36303:case 36311:case 36292:return Vy}}function Gy(n,e){n.uniform1fv(this.addr,e)}function Wy(n,e){let t=jr(e,this.size,2);n.uniform2fv(this.addr,t)}function Xy(n,e){let t=jr(e,this.size,3);n.uniform3fv(this.addr,t)}function $y(n,e){let t=jr(e,this.size,4);n.uniform4fv(this.addr,t)}function qy(n,e){let t=jr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Yy(n,e){let t=jr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Zy(n,e){let t=jr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Jy(n,e){n.uniform1iv(this.addr,e)}function Ky(n,e){n.uniform2iv(this.addr,e)}function jy(n,e){n.uniform3iv(this.addr,e)}function Qy(n,e){n.uniform4iv(this.addr,e)}function eM(n,e){n.uniform1uiv(this.addr,e)}function tM(n,e){n.uniform2uiv(this.addr,e)}function nM(n,e){n.uniform3uiv(this.addr,e)}function iM(n,e){n.uniform4uiv(this.addr,e)}function sM(n,e,t){let i=this.cache,s=e.length,r=zc(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Vc(Mm):a=ym;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function rM(n,e,t){let i=this.cache,s=e.length,r=zc(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||wm,r[a])}function aM(n,e,t){let i=this.cache,s=e.length,r=zc(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Vc(Sm):a=Em;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function oM(n,e,t){let i=this.cache,s=e.length,r=zc(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||bm,r[a])}function lM(n){switch(n){case 5126:return Gy;case 35664:return Wy;case 35665:return Xy;case 35666:return $y;case 35674:return qy;case 35675:return Yy;case 35676:return Zy;case 5124:case 35670:return Jy;case 35667:case 35671:return Ky;case 35668:case 35672:return jy;case 35669:case 35673:return Qy;case 5125:return eM;case 36294:return tM;case 36295:return nM;case 36296:return iM;case 35678:case 36198:case 36298:case 36306:case 35682:return sM;case 35679:case 36299:case 36307:return rM;case 35680:case 36300:case 36308:case 36293:return aM;case 36289:case 36303:case 36311:case 36292:return oM}}function sm(n,e){n.seq.push(e),n.map[e.id]=e}function cM(n,e,t){let i=n.name,s=i.length;for(Zu.lastIndex=0;;){let r=Zu.exec(i),a=Zu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){sm(t,c===void 0?new ju(o,n,e):new Qu(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new ed(o),sm(t,f)),t=f}}}function rm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function dM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function fM(n){it._getMatrix(am,it.workingColorSpace,n);let e=`mat3( ${am.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(n)){case Va:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function om(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+dM(n.getShaderSource(e),o)}else return r}function pM(n,e){let t=fM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function gM(n,e){let t=mM[e];return t===void 0?(ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function xM(){it.getLuminanceCoefficients(Uc);let n=Uc.x.toFixed(4),e=Uc.y.toFixed(4),t=Uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _M(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(go).join(`
`)}function vM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function yM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function go(n){return n!==""}function lm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function cm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function td(n){return n.replace(MM,SM)}function SM(n,e){let t=qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return td(t)}function hm(n){return n.replace(bM,wM)}function wM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function um(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function TM(n){return EM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function RM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":AM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function PM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":CM[n.combine]||"ENVMAP_BLENDING_NONE"}function IM(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=TM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=RM(t),f=PM(t),u=_M(t),m=vM(r),p=s.createProgram(),x,d,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(go).join(`
`),x.length>0&&(x+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(go).join(`
`),d.length>0&&(d+=`
`)):(x=[um(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(go).join(`
`),d=[um(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ui?"#define TONE_MAPPING":"",t.toneMapping!==Ui?qe.tonemapping_pars_fragment:"",t.toneMapping!==Ui?gM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,pM("linearToOutputTexel",t.outputColorSpace),xM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(go).join(`
`)),a=td(a),a=lm(a,t),a=cm(a,t),o=td(o),o=lm(o,t),o=cm(o,t),a=hm(a),o=hm(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,d=["#define varying in",t.glslVersion===ku?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ku?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let S=g+x+a,C=g+d+o,w=rm(s,s.VERTEX_SHADER,S),R=rm(s,s.FRAGMENT_SHADER,C);s.attachShader(p,w),s.attachShader(p,R),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(P){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(p)||"",B=s.getShaderInfoLog(w)||"",U=s.getShaderInfoLog(R)||"",V=O.trim(),X=B.trim(),K=U.trim(),$=!0,ee=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,w,R);else{let q=om(s,w,"vertex"),te=om(s,R,"fragment");Fe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+V+`
`+q+`
`+te)}else V!==""?ze("WebGLProgram: Program Info Log:",V):(X===""||K==="")&&(ee=!1);ee&&(P.diagnostics={runnable:$,programLog:V,vertexShader:{log:X,prefix:x},fragmentShader:{log:K,prefix:d}})}s.deleteShader(w),s.deleteShader(R),_=new Jr(s,p),E=yM(s,p)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let E;this.getAttributes=function(){return E===void 0&&b(this),E};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(p,hM)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=uM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=R,this}function NM(n){return n===Ps||n===ho||n===uo}function DM(n,e,t,i,s,r){let a=new Br,o=new nd,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,E,D,P,O,B){let U=P.fog,V=O.geometry,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,K=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,$=e.get(_.envMap||X,K),ee=u[_.type],q=i.precision;_.precision!==null&&(q=i.getMaxPrecision(_.precision),q!==_.precision&&ze("WebGLProgram.getParameters:",_.precision,"not supported, using",q,"instead."));let te=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,we=te!==void 0?te.length:0,Te=0;V.morphAttributes.position!==void 0&&(Te=1),V.morphAttributes.normal!==void 0&&(Te=2),V.morphAttributes.color!==void 0&&(Te=3);let Qe,j,Me,Re;if(ee){let ve=Bi[ee];Qe=ve.vertexShader,j=ve.fragmentShader}else{Qe=_.vertexShader,j=_.fragmentShader;let ve=o.getVertexShaderStage(_),Je=o.getFragmentShaderStage(_);o.update(_,ve,Je),Me=ve.id,Re=Je.id}let Ue=n.getRenderTarget(),Se=n.state.buffers.depth.getReversed(),Xe=O.isInstancedMesh===!0,kt=O.isBatchedMesh===!0,Oe=!!_.map,dt=!!_.matcap,At=!!$,tt=At&&$.isPMREMTexture===!0,tn=!!_.aoMap,Lt=!!_.lightMap,$n=!!_.bumpMap&&_.wireframe===!1,Rt=!!_.normalMap,ni=!!_.displacementMap,nn=!!_.emissiveMap,Dn=!!_.metalnessMap,qn=!!_.roughnessMap,Yn=_.anisotropy>0,F=_.clearcoat>0,Zn=_.diffuseRoughness>0,Ct=_.dispersion>0,Pt=_.retroreflectivity>0,de=_.iridescence>0,Wt=_.sheen>0,Be=_.transmission>0,Ge=Yn&&!!_.anisotropyMap,T=F&&!!_.clearcoatMap,y=F&&!!_.clearcoatNormalMap,k=F&&!!_.clearcoatRoughnessMap,ne=Zn&&!!_.diffuseRoughnessMap,Q=de&&!!_.iridescenceMap,he=de&&!!_.iridescenceThicknessMap,fe=Wt&&!!_.sheenColorMap,Z=Wt&&!!_.sheenRoughnessMap,J=!!_.specularMap,ue=!!_.specularColorMap,Ae=!!_.specularIntensityMap,I=Be&&!!_.transmissionMap,Y=Be&&!!_.thicknessMap,ie=!!_.gradientMap,le=!!_.alphaMap,ge=_.alphaTest>0,_e=!!_.alphaHash,ke=!!_.extensions,se=Ui;_.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(se=n.toneMapping);let Ye=tt?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,Le={shaderID:ee,shaderType:_.type,shaderName:_.name,vertexShader:Qe,fragmentShader:j,defines:_.defines,customVertexShaderID:Me,customFragmentShaderID:Re,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:q,batching:kt,batchingColor:kt&&O._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&O.instanceColor!==null,instancingMorph:Xe&&O.morphTexture!==null,outputColorSpace:Ue===null?n.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Oe,matcap:dt,envMap:At,envMapMode:At&&$.mapping,envMapPMREM:tt,envMapMaxLod:tt?Ye.length-1:null,envMapSize:tt?Ye[0].width:null,aoMap:tn,lightMap:Lt,bumpMap:$n,normalMap:Rt,displacementMap:ni,emissiveMap:nn,normalMapObjectSpace:Rt&&_.normalMapType===Lp,normalMapTangentSpace:Rt&&_.normalMapType===fo,packedNormalMap:Rt&&_.normalMapType===fo&&NM(_.normalMap.format),metalnessMap:Dn,roughnessMap:qn,anisotropy:Yn,anisotropyMap:Ge,clearcoat:F,clearcoatMap:T,clearcoatNormalMap:y,clearcoatRoughnessMap:k,diffuseRoughness:Zn,diffuseRoughnessMap:ne,dispersion:Ct,retroreflection:Pt,iridescence:de,iridescenceMap:Q,iridescenceThicknessMap:he,sheen:Wt,sheenColorMap:fe,sheenRoughnessMap:Z,specularMap:J,specularColorMap:ue,specularIntensityMap:Ae,transmission:Be,transmissionMap:I,thicknessMap:Y,gradientMap:ie,opaque:_.transparent===!1&&_.blending===qr&&_.alphaToCoverage===!1,alphaMap:le,alphaTest:ge,alphaHash:_e,combine:_.combine,mapUv:Oe&&m(_.map.channel),aoMapUv:tn&&m(_.aoMap.channel),lightMapUv:Lt&&m(_.lightMap.channel),bumpMapUv:$n&&m(_.bumpMap.channel),normalMapUv:Rt&&m(_.normalMap.channel),displacementMapUv:ni&&m(_.displacementMap.channel),emissiveMapUv:nn&&m(_.emissiveMap.channel),metalnessMapUv:Dn&&m(_.metalnessMap.channel),roughnessMapUv:qn&&m(_.roughnessMap.channel),anisotropyMapUv:Ge&&m(_.anisotropyMap.channel),clearcoatMapUv:T&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:y&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&m(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&m(_.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:he&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:Z&&m(_.sheenRoughnessMap.channel),specularMapUv:J&&m(_.specularMap.channel),specularColorMapUv:ue&&m(_.specularColorMap.channel),specularIntensityMapUv:Ae&&m(_.specularIntensityMap.channel),transmissionMapUv:I&&m(_.transmissionMap.channel),thicknessMapUv:Y&&m(_.thicknessMap.channel),alphaMapUv:le&&m(_.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Rt||Yn),vertexNormals:!!V.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!V.attributes.uv&&(Oe||le),fog:!!U,useFog:_.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||V.attributes.normal===void 0&&Rt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Se,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:Te,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(ve=>ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:se,decodeVideoTexture:Oe&&_.map.isVideoTexture===!0&&it.getTransfer(_.map.colorSpace)===ht,decodeVideoTextureEmissive:nn&&_.emissiveMap.isVideoTexture===!0&&it.getTransfer(_.emissiveMap.colorSpace)===ht,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Tn,flipSided:_.side===_n,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ke&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&_.extensions.multiDraw===!0||kt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Le.vertexUv1s=l.has(1),Le.vertexUv2s=l.has(2),Le.vertexUv3s=l.has(3),l.clear(),Le}function x(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let D in _.defines)E.push(D),E.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(d(E,_),g(E,_)),E.push(_.customProgramCacheKey),E.join()}function d(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapPMREM),_.push(E.envMapMaxLod),_.push(E.envMapSize),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.diffuseRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbeGrids),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function g(_,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function S(_){let E=u[_.type],D;if(E){let P=Bi[E];D=Nc.clone(P.uniforms)}else D=_.uniforms;return D}function C(_,E){let D=h.get(E);return D!==void 0?++D.usedTimes:(D=new IM(n,E,_,s),c.push(D),h.set(E,D)),D}function w(_){if(--_.usedTimes===0){let E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function R(_){o.remove(_)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:S,acquireProgram:C,releaseProgram:w,releaseShaderCache:R,programs:c,dispose:b}}function UM(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function FM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function dm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function fm(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,p,x,d,g){let S=n[e];return S===void 0?(S={id:u.id,object:u,geometry:m,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:d,group:g},n[e]=S):(S.id=u.id,S.object=u,S.geometry=m,S.material=p,S.materialVariant=a(u),S.groupOrder=x,S.renderOrder=u.renderOrder,S.z=d,S.group=g),e++,S}function l(u,m,p,x,d,g,S){S.reversedDepth===!0&&(d=-d);let C=o(u,m,p,x,d,g);p.transmission>0?i.push(C):p.transparent===!0?s.push(C):t.push(C)}function c(u,m,p,x,d,g){let S=o(u,m,p,x,d,g);p.transmission>0?i.unshift(S):p.transparent===!0?s.unshift(S):t.unshift(S)}function h(u,m){t.length>1&&t.sort(u||FM),i.length>1&&i.sort(m||dm),s.length>1&&s.sort(m||dm)}function f(){for(let u=e,m=n.length;u<m;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function OM(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new fm,n.set(i,[a])):s>=r.length?(a=new fm,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function BM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new $e};break;case"SpotLight":t={position:new N,direction:new N,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function kM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function VM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function HM(n){let e=new BM,t=kM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new ft,a=new ft;function o(c){let h=0,f=0,u=0,m=0,p=0,x=0,d=0,g=0,S=0,C=0,w=0,R=0,b=0,_=0,E=0,D=0;c.sort(VM);for(let O=0,B=c.length;O<B;O++){let U=c[O],V=U.color,X=U.intensity,K=U.distance,$=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Ps?$=U.shadow.map.texture:$=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=V.r*X,f+=V.g*X,u+=V.b*X;else if(U.isSunLight){let ee=e.get(U);if(ee.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let q=U.shadow,te=t.get(U);te.shadowIntensity=q.intensity,te.shadowBias=q.bias,te.shadowNormalBias=q.normalBias,te.shadowRadius=q.radius,te.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[p]=te,i.sunShadowMap[p]=$;let we=q.getViewportCount();for(let Te=0;Te<we;Te++)i.sunShadowMatrix[x+Te]=q.getMatrix(Te),i.sunShadowCascade[x+Te]=q._cascadeData[Te];x+=we,p++}i.sun[m]=ee,m++}else if(U.isDirectionalLight){let ee=e.get(U);if(ee.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let q=U.shadow,te=t.get(U);te.shadowIntensity=q.intensity,te.shadowBias=q.bias,te.shadowNormalBias=q.normalBias,te.shadowRadius=q.radius,te.shadowMapSize=q.mapSize,i.directionalShadow[d]=te,i.directionalShadowMap[d]=$,i.directionalShadowMatrix[d]=U.shadow.matrix,R++}i.directional[d]=ee,d++}else if(U.isSpotLight){let ee=e.get(U);ee.position.setFromMatrixPosition(U.matrixWorld),ee.color.copy(V).multiplyScalar(X),ee.distance=K,ee.coneCos=Math.cos(U.angle),ee.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),ee.decay=U.decay,i.spot[S]=ee;let q=U.shadow;if(U.map&&(i.spotLightMap[E]=U.map,E++,q.updateMatrices(U),U.castShadow&&D++),i.spotLightMatrix[S]=q.matrix,U.castShadow){let te=t.get(U);te.shadowIntensity=q.intensity,te.shadowBias=q.bias,te.shadowNormalBias=q.normalBias,te.shadowRadius=q.radius,te.shadowMapSize=q.mapSize,i.spotShadow[S]=te,i.spotShadowMap[S]=$,_++}S++}else if(U.isRectAreaLight){let ee=e.get(U);ee.color.copy(V).multiplyScalar(X),ee.halfWidth.set(U.width*.5,0,0),ee.halfHeight.set(0,U.height*.5,0),i.rectArea[C]=ee,C++}else if(U.isPointLight){let ee=e.get(U);if(ee.color.copy(U.color).multiplyScalar(U.intensity),ee.distance=U.distance,ee.decay=U.decay,U.castShadow){let q=U.shadow,te=t.get(U);te.shadowIntensity=q.intensity,te.shadowBias=q.bias,te.shadowNormalBias=q.normalBias,te.shadowRadius=q.radius,te.shadowMapSize=q.mapSize,te.shadowCameraNear=q.camera.near,te.shadowCameraFar=q.camera.far,i.pointShadow[g]=te,i.pointShadowMap[g]=$,i.pointShadowMatrix[g]=U.shadow.matrix,b++}i.point[g]=ee,g++}else if(U.isHemisphereLight){let ee=e.get(U);ee.skyColor.copy(U.color).multiplyScalar(X),ee.groundColor.copy(U.groundColor).multiplyScalar(X),i.hemi[w]=ee,w++}}C>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let P=i.hash;(P.sunLength!==m||P.directionalLength!==d||P.pointLength!==g||P.spotLength!==S||P.rectAreaLength!==C||P.hemiLength!==w||P.numSunShadows!==p||P.numDirectionalShadows!==R||P.numPointShadows!==b||P.numSpotShadows!==_||P.numSpotMaps!==E)&&(i.sun.length=m,i.directional.length=d,i.spot.length=S,i.rectArea.length=C,i.point.length=g,i.hemi.length=w,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+E-D,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=D,P.sunLength=m,P.directionalLength=d,P.pointLength=g,P.spotLength=S,P.rectAreaLength=C,P.hemiLength=w,P.numSunShadows=p,P.numDirectionalShadows=R,P.numPointShadows=b,P.numSpotShadows=_,P.numSpotMaps=E,i.version=zM++)}function l(c,h){let f=0,u=0,m=0,p=0,x=0,d=0,g=h.matrixWorldInverse;for(let S=0,C=c.length;S<C;S++){let w=c[S];if(w.isSunLight){let R=i.sun[f];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(g),f++}else if(w.isDirectionalLight){let R=i.directional[u];R.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),u++}else if(w.isSpotLight){let R=i.spot[p];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),p++}else if(w.isRectAreaLight){let R=i.rectArea[x];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(g),a.identity(),r.copy(w.matrixWorld),r.premultiply(g),a.extractRotation(r),R.halfWidth.set(w.width*.5,0,0),R.halfHeight.set(0,w.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),x++}else if(w.isPointLight){let R=i.point[m];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(g),m++}else if(w.isHemisphereLight){let R=i.hemi[d];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(g),d++}}}return{setup:o,setupView:l,state:i}}function pm(n){let e=new HM(n),t=[],i=[],s=[];function r(f){h.camera=f,t.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){i.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function GM(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new pm(n),e.set(s,[o])):r>=a.length?(o=new pm(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}function YM(n,e,t){let i=new Es,s=new We,r=new We,a=new mt,o=new Ul,l=new Fl,c={},h=t.maxTextureSize,f={[ui]:_n,[_n]:ui,[Tn]:Tn},u=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:WM,fragmentShader:XM}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let p=new En;p.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ft(p,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ks;let g=this.type;this.render=function(b,_,E){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||b.length===0)return;this.type===cp&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ks);let D=n.getRenderTarget(),P=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),B=n.state;B.setBlending(js),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let U=g!==this.type;U&&_.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(X=>X.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,X=b.length;V<X;V++){let K=b[V],$=K.shadow;if($===void 0){ze("WebGLShadowMap:",K,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let ee=$.getFrameExtents();s.multiply(ee),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,$.mapSize.y=r.y));let q=n.state.buffers.depth.getReversed();if($.camera._reversedDepth=q,$.map===null||U===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===$r){if(K.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new gn(s.x,s.y,{format:Ps,type:fi,minFilter:sn,magFilter:sn,generateMipmaps:!1}),$.map.texture.name=K.name+".shadowMap",$.map.depthTexture=new hi(s.x,s.y,Rn),$.map.depthTexture.name=K.name+".shadowMapDepth",$.map.depthTexture.format=Li,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=It,$.map.depthTexture.magFilter=It}else K.isPointLight?($.map=new xo(s.x),$.map.depthTexture=new Za(s.x,di)):($.map=new gn(s.x,s.y),$.map.depthTexture=new hi(s.x,s.y,di)),$.map.depthTexture.name=K.name+".shadowMap",$.map.depthTexture.format=Li,this.type===Ks?($.map.depthTexture.compareFunction=q?Ou:Fu,$.map.depthTexture.minFilter=sn,$.map.depthTexture.magFilter=sn):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=It,$.map.depthTexture.magFilter=It);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let te=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();K.isPointLight!==!0&&$.updateMatrices(K,E);let we=($.camera.layers.mask&4294967294)!==0?$.camera.layers:E.layers;for(let Te=0;Te<te;Te++){let Qe=$.getCamera(Te);if(K.isPointLight){let j=$.camera,Me=$.matrix,Re=K.distance||j.far;Re!==j.far&&(j.far=Re,j.updateProjectionMatrix()),mo.setFromMatrixPosition(K.matrixWorld),j.position.copy(mo),Ju.copy(j.position),Ju.add($M[Te]),j.up.copy(qM[Te]),j.lookAt(Ju),j.updateMatrixWorld(),Me.makeTranslation(-mo.x,-mo.y,-mo.z),mm.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),$._frustum.setFromProjectionMatrix(mm,j.coordinateSystem,j.reversedDepth)}if($.map.isWebGLCubeRenderTarget)n.setRenderTarget($.map,Te),n.clear();else{Te===0&&(n.setRenderTarget($.map),n.clear());let j=$.getViewport(Te);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),B.viewport(a)}i=$.getFrustum(Te),w(_,E,Qe,K,we,this.type)}$.isPointLightShadow!==!0&&this.type===$r&&S($,E),$.needsUpdate=!1}g=this.type,d.needsUpdate=!1,n.setRenderTarget(D,P,O)};function S(b,_){let E=e.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null?b.mapPass=new gn(s.x,s.y,{format:Ps,type:fi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(_,null,E,u,x,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value.set(b.map.width,b.map.height),m.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(_,null,E,m,x,null)}function C(b,_,E,D){let P=null,O=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(O!==void 0)P=O;else if(P=E.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let B=P.uuid,U=_.uuid,V=c[B];V===void 0&&(V={},c[B]=V);let X=V[U];X===void 0&&(X=P.clone(),V[U]=X,_.addEventListener("dispose",R)),P=X}if(P.visible=_.visible,P.wireframe=_.wireframe,D===$r?P.side=_.shadowSide!==null?_.shadowSide:_.side:P.side=_.shadowSide!==null?_.shadowSide:f[_.side],P.alphaMap=_.alphaMap,P.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,P.map=_.map,P.clipShadows=_.clipShadows,P.clippingPlanes=_.clippingPlanes,P.clipIntersection=_.clipIntersection,P.displacementMap=_.displacementMap,P.displacementScale=_.displacementScale,P.displacementBias=_.displacementBias,P.wireframeLinewidth=_.wireframeLinewidth,P.linewidth=_.linewidth,E.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let B=n.properties.get(P);B.light=E}return P}function w(b,_,E,D,P,O){if(b.visible===!1)return;if(b.layers.test(P)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&O===$r)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let V=e.update(b),X=b.material;if(Array.isArray(X)){let K=V.groups;for(let $=0,ee=K.length;$<ee;$++){let q=K[$],te=X[q.materialIndex];if(te&&te.visible){let we=C(b,te,D,O);b.onBeforeShadow(n,b,_,E,V,we,q),n.renderBufferDirect(E,null,V,we,b,q),b.onAfterShadow(n,b,_,E,V,we,q)}}}else if(X.visible){let K=C(b,X,D,O);b.onBeforeShadow(n,b,_,E,V,K,null),n.renderBufferDirect(E,null,V,K,b,null),b.onAfterShadow(n,b,_,E,V,K,null)}}let U=b.children;for(let V=0,X=U.length;V<X;V++)w(U[V],_,E,D,P,O)}function R(b){b.target.removeEventListener("dispose",R);for(let E in c){let D=c[E],P=b.target.uuid;P in D&&(D[P].dispose(),delete D[P])}}}function ZM(n,e){function t(){let I=!1,Y=new mt,ie=null,le=new mt(0,0,0,0);return{setMask:function(ge){ie!==ge&&!I&&(n.colorMask(ge,ge,ge,ge),ie=ge)},setLocked:function(ge){I=ge},setClear:function(ge,_e,ke,se,Ye){Ye===!0&&(ge*=se,_e*=se,ke*=se),Y.set(ge,_e,ke,se),le.equals(Y)===!1&&(n.clearColor(ge,_e,ke,se),le.copy(Y))},reset:function(){I=!1,ie=null,le.set(-1,0,0,0)}}}function i(){let I=!1,Y=!1,ie=null,le=null,ge=null;return{setReversed:function(_e){if(Y!==_e){let ke=e.get("EXT_clip_control");_e?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),Y=_e;let se=ge;ge=null,this.setClear(se)}},getReversed:function(){return Y},setTest:function(_e){_e?Se(n.DEPTH_TEST):Xe(n.DEPTH_TEST)},setMask:function(_e){ie!==_e&&!I&&(n.depthMask(_e),ie=_e)},setFunc:function(_e){if(Y&&(_e=Gp[_e]),le!==_e){switch(_e){case Ml:n.depthFunc(n.NEVER);break;case Sl:n.depthFunc(n.ALWAYS);break;case bl:n.depthFunc(n.LESS);break;case ws:n.depthFunc(n.LEQUAL);break;case wl:n.depthFunc(n.EQUAL);break;case El:n.depthFunc(n.GEQUAL);break;case Lr:n.depthFunc(n.GREATER);break;case Tl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}le=_e}},setLocked:function(_e){I=_e},setClear:function(_e){ge!==_e&&(ge=_e,Y&&(_e=1-_e),n.clearDepth(_e))},reset:function(){I=!1,ie=null,le=null,ge=null,Y=!1}}}function s(){let I=!1,Y=null,ie=null,le=null,ge=null,_e=null,ke=null,se=null,Ye=null;return{setTest:function(Le){I||(Le?Se(n.STENCIL_TEST):Xe(n.STENCIL_TEST))},setMask:function(Le){Y!==Le&&!I&&(n.stencilMask(Le),Y=Le)},setFunc:function(Le,ve,Je){(ie!==Le||le!==ve||ge!==Je)&&(n.stencilFunc(Le,ve,Je),ie=Le,le=ve,ge=Je)},setOp:function(Le,ve,Je){(_e!==Le||ke!==ve||se!==Je)&&(n.stencilOp(Le,ve,Je),_e=Le,ke=ve,se=Je)},setLocked:function(Le){I=Le},setClear:function(Le){Ye!==Le&&(n.clearStencil(Le),Ye=Le)},reset:function(){I=!1,Y=null,ie=null,le=null,ge=null,_e=null,ke=null,se=null,Ye=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},f={},u={},m=new WeakMap,p=[],x=null,d=!1,g=null,S=null,C=null,w=null,R=null,b=null,_=null,E=new $e(0,0,0),D=0,P=!1,O=null,B=null,U=null,V=null,X=null,K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,ee=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(q)[1]),$=ee>=1):q.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),$=ee>=2);let te=null,we={},Te=n.getParameter(n.SCISSOR_BOX),Qe=n.getParameter(n.VIEWPORT),j=new mt().fromArray(Te),Me=new mt().fromArray(Qe);function Re(I,Y,ie,le){let ge=new Uint8Array(4),_e=n.createTexture();n.bindTexture(I,_e),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ke=0;ke<ie;ke++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(Y,0,n.RGBA,1,1,le,0,n.RGBA,n.UNSIGNED_BYTE,ge):n.texImage2D(Y+ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ge);return _e}let Ue={};Ue[n.TEXTURE_2D]=Re(n.TEXTURE_2D,n.TEXTURE_2D,1),Ue[n.TEXTURE_CUBE_MAP]=Re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[n.TEXTURE_2D_ARRAY]=Re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ue[n.TEXTURE_3D]=Re(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Se(n.DEPTH_TEST),a.setFunc(ws),Rt(!1),ni(pu),Se(n.CULL_FACE),Lt(js);function Se(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function Xe(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function kt(I,Y){return I===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===Y&&u[n.READ_FRAMEBUFFER]===Y?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Y),u[n.DRAW_FRAMEBUFFER]=Y,u[n.READ_FRAMEBUFFER]=Y,!0):u[I]===Y?!1:(n.bindFramebuffer(I,Y),u[I]=Y,!0)}function Oe(I){return I===n.FRAMEBUFFER&&(I=n.DRAW_FRAMEBUFFER),u[I]||null}function dt(I,Y){let ie=p,le=!1;if(I){ie=m.get(Y),ie===void 0&&(ie=[],m.set(Y,ie));let ge=I.textures;if(ie.length!==ge.length||ie[0]!==n.COLOR_ATTACHMENT0){for(let _e=0,ke=ge.length;_e<ke;_e++)ie[_e]=n.COLOR_ATTACHMENT0+_e;ie.length=ge.length,le=!0}}else ie[0]!==n.BACK&&(ie[0]=n.BACK,le=!0);le&&n.drawBuffers(ie)}function At(I){return x!==I?(n.useProgram(I),x=I,!0):!1}let tt={[Qs]:n.FUNC_ADD,[up]:n.FUNC_SUBTRACT,[dp]:n.FUNC_REVERSE_SUBTRACT};tt[fp]=n.MIN,tt[pp]=n.MAX;let tn={[mp]:n.ZERO,[gp]:n.ONE,[xp]:n.SRC_COLOR,[_u]:n.SRC_ALPHA,[bp]:n.SRC_ALPHA_SATURATE,[Mp]:n.DST_COLOR,[vp]:n.DST_ALPHA,[_p]:n.ONE_MINUS_SRC_COLOR,[vu]:n.ONE_MINUS_SRC_ALPHA,[Sp]:n.ONE_MINUS_DST_COLOR,[yp]:n.ONE_MINUS_DST_ALPHA,[wp]:n.CONSTANT_COLOR,[Ep]:n.ONE_MINUS_CONSTANT_COLOR,[Tp]:n.CONSTANT_ALPHA,[Ap]:n.ONE_MINUS_CONSTANT_ALPHA};function Lt(I,Y,ie,le,ge,_e,ke,se,Ye,Le){if(I===js){d===!0&&(Xe(n.BLEND),d=!1);return}if(d===!1&&(Se(n.BLEND),d=!0),I!==hp){if(I!==g||Le!==P){if((S!==Qs||R!==Qs)&&(n.blendEquation(n.FUNC_ADD),S=Qs,R=Qs),Le)switch(I){case qr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mu:n.blendFunc(n.ONE,n.ONE);break;case gu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Fe("WebGLState: Invalid blending: ",I);break}else switch(I){case qr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case gu:Fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xu:Fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Fe("WebGLState: Invalid blending: ",I);break}C=null,w=null,b=null,_=null,E.set(0,0,0),D=0,g=I,P=Le}return}ge=ge||Y,_e=_e||ie,ke=ke||le,(Y!==S||ge!==R)&&(n.blendEquationSeparate(tt[Y],tt[ge]),S=Y,R=ge),(ie!==C||le!==w||_e!==b||ke!==_)&&(n.blendFuncSeparate(tn[ie],tn[le],tn[_e],tn[ke]),C=ie,w=le,b=_e,_=ke),(se.equals(E)===!1||Ye!==D)&&(n.blendColor(se.r,se.g,se.b,Ye),E.copy(se),D=Ye),g=I,P=!1}function $n(I,Y){I.side===Tn?Xe(n.CULL_FACE):Se(n.CULL_FACE);let ie=I.side===_n;Y&&(ie=!ie),Rt(ie),I.blending===qr&&I.transparent===!1?Lt(js):Lt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let le=I.stencilWrite;o.setTest(le),le&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Dn(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Se(n.SAMPLE_ALPHA_TO_COVERAGE):Xe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(I){O!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),O=I)}function ni(I){I!==op?(Se(n.CULL_FACE),I!==B&&(I===pu?n.cullFace(n.BACK):I===lp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Xe(n.CULL_FACE),B=I}function nn(I){I!==U&&($&&n.lineWidth(I),U=I)}function Dn(I,Y,ie){I?(Se(n.POLYGON_OFFSET_FILL),(V!==Y||X!==ie)&&(V=Y,X=ie,a.getReversed()&&(Y=-Y,ie=-ie),n.polygonOffset(Y,ie))):Xe(n.POLYGON_OFFSET_FILL)}function qn(I){I?Se(n.SCISSOR_TEST):Xe(n.SCISSOR_TEST)}function Yn(I){I===void 0&&(I=n.TEXTURE0+K-1),te!==I&&(n.activeTexture(I),te=I)}function F(I,Y,ie){ie===void 0&&(te===null?ie=n.TEXTURE0+K-1:ie=te);let le=we[ie];le===void 0&&(le={type:void 0,texture:void 0},we[ie]=le),(le.type!==I||le.texture!==Y)&&(te!==ie&&(n.activeTexture(ie),te=ie),n.bindTexture(I,Y||Ue[I]),le.type=I,le.texture=Y)}function Zn(){let I=we[te];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Ct(){try{n.compressedTexImage2D(...arguments)}catch(I){Fe("WebGLState:",I)}}function Pt(){try{n.compressedTexImage3D(...arguments)}catch(I){Fe("WebGLState:",I)}}function de(){try{n.texSubImage2D(...arguments)}catch(I){Fe("WebGLState:",I)}}function Wt(){try{n.texSubImage3D(...arguments)}catch(I){Fe("WebGLState:",I)}}function Be(){try{n.compressedTexSubImage2D(...arguments)}catch(I){Fe("WebGLState:",I)}}function Ge(){try{n.compressedTexSubImage3D(...arguments)}catch(I){Fe("WebGLState:",I)}}function T(){try{n.texStorage2D(...arguments)}catch(I){Fe("WebGLState:",I)}}function y(){try{n.texStorage3D(...arguments)}catch(I){Fe("WebGLState:",I)}}function k(){try{n.texImage2D(...arguments)}catch(I){Fe("WebGLState:",I)}}function ne(){try{n.texImage3D(...arguments)}catch(I){Fe("WebGLState:",I)}}function Q(I){return f[I]!==void 0?f[I]:n.getParameter(I)}function he(I,Y){f[I]!==Y&&(n.pixelStorei(I,Y),f[I]=Y)}function fe(I){j.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),j.copy(I))}function Z(I){Me.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),Me.copy(I))}function J(I,Y){let ie=c.get(Y);ie===void 0&&(ie=new WeakMap,c.set(Y,ie));let le=ie.get(I);le===void 0&&(le=n.getUniformBlockIndex(Y,I.name),n.uniformBlockBinding(Y,le,le),ie.set(I,le))}function ue(I,Y,ie){let ge=c.get(Y).get(I);l[ge]!==ie&&(n.bindBufferBase(n.UNIFORM_BUFFER,ge,ie),l[ge]=ie)}function Ae(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},te=null,we={},u={},l={},m=new WeakMap,p=[],x=null,d=!1,g=null,S=null,C=null,w=null,R=null,b=null,_=null,E=new $e(0,0,0),D=0,P=!1,O=null,B=null,U=null,V=null,X=null,j.set(0,0,n.canvas.width,n.canvas.height),Me.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Se,disable:Xe,bindFramebuffer:kt,getBoundFramebuffer:Oe,drawBuffers:dt,useProgram:At,setBlending:Lt,setMaterial:$n,setFlipSided:Rt,setCullFace:ni,setLineWidth:nn,setPolygonOffset:Dn,setScissorTest:qn,activeTexture:Yn,bindTexture:F,unbindTexture:Zn,compressedTexImage2D:Ct,compressedTexImage3D:Pt,texImage2D:k,texImage3D:ne,pixelStorei:he,getParameter:Q,updateUBOMapping:J,uniformBlockBinding:ue,texStorage2D:T,texStorage3D:y,texSubImage2D:de,texSubImage3D:Wt,compressedTexSubImage2D:Be,compressedTexSubImage3D:Ge,scissor:fe,viewport:Z,reset:Ae}}function JM(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new We,h=new WeakMap,f=new Set,u,m=new WeakMap,p=new Set,x=new FinalizationRegistry(T=>p.delete(T)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,y){return d?new OffscreenCanvas(T,y):Ha("canvas")}function S(T,y,k){let ne=1,Q=Ge(T);if((Q.width>k||Q.height>k)&&(ne=k/Math.max(Q.width,Q.height)),ne<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let he=Math.floor(ne*Q.width),fe=Math.floor(ne*Q.height);u===void 0&&(u=g(he,fe));let Z=y?g(he,fe):u;return Z.width=he,Z.height=fe,Z.getContext("2d").drawImage(T,0,0,he,fe),ze("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+he+"x"+fe+")."),Z}else return"data"in T&&ze("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),T;return T}function C(T){return T.type===Rn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function w(T){n.generateMipmap(T)}function R(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(T,y,k,ne,Q,he=!1){if(T!==null){if(n[T]!==void 0)return n[T];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let fe;ne&&(fe=e.get("EXT_texture_norm16"),fe||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=y;if(y===n.RED&&(k===n.FLOAT&&(Z=n.R32F),k===n.HALF_FLOAT&&(Z=n.R16F),k===n.UNSIGNED_BYTE&&(Z=n.R8),k===n.UNSIGNED_SHORT&&fe&&(Z=fe.R16_EXT),k===n.SHORT&&fe&&(Z=fe.R16_SNORM_EXT)),y===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.R8UI),k===n.UNSIGNED_SHORT&&(Z=n.R16UI),k===n.UNSIGNED_INT&&(Z=n.R32UI),k===n.BYTE&&(Z=n.R8I),k===n.SHORT&&(Z=n.R16I),k===n.INT&&(Z=n.R32I)),y===n.RG&&(k===n.FLOAT&&(Z=n.RG32F),k===n.HALF_FLOAT&&(Z=n.RG16F),k===n.UNSIGNED_BYTE&&(Z=n.RG8),k===n.UNSIGNED_SHORT&&fe&&(Z=fe.RG16_EXT),k===n.SHORT&&fe&&(Z=fe.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.RG8UI),k===n.UNSIGNED_SHORT&&(Z=n.RG16UI),k===n.UNSIGNED_INT&&(Z=n.RG32UI),k===n.BYTE&&(Z=n.RG8I),k===n.SHORT&&(Z=n.RG16I),k===n.INT&&(Z=n.RG32I)),y===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),k===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),k===n.UNSIGNED_INT&&(Z=n.RGB32UI),k===n.BYTE&&(Z=n.RGB8I),k===n.SHORT&&(Z=n.RGB16I),k===n.INT&&(Z=n.RGB32I)),y===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),k===n.UNSIGNED_INT&&(Z=n.RGBA32UI),k===n.BYTE&&(Z=n.RGBA8I),k===n.SHORT&&(Z=n.RGBA16I),k===n.INT&&(Z=n.RGBA32I)),y===n.RGB&&(k===n.UNSIGNED_SHORT&&fe&&(Z=fe.RGB16_EXT),k===n.SHORT&&fe&&(Z=fe.RGB16_SNORM_EXT),k===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),y===n.RGBA){let J=he?Va:it.getTransfer(Q);k===n.FLOAT&&(Z=n.RGBA32F),k===n.HALF_FLOAT&&(Z=n.RGBA16F),k===n.UNSIGNED_BYTE&&(Z=J===ht?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT&&fe&&(Z=fe.RGBA16_EXT),k===n.SHORT&&fe&&(Z=fe.RGBA16_SNORM_EXT),k===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function _(T,y){let k;return T?y===null||y===di||y===er?k=n.DEPTH24_STENCIL8:y===Rn?k=n.DEPTH32F_STENCIL8:y===Yr&&(k=n.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===di||y===er?k=n.DEPTH_COMPONENT24:y===Rn?k=n.DEPTH_COMPONENT32F:y===Yr&&(k=n.DEPTH_COMPONENT16),k}function E(T,y){return C(T)===!0||T.isFramebufferTexture&&T.minFilter!==It&&T.minFilter!==sn?Math.log2(Math.max(y.width,y.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?y.mipmaps.length:1}function D(T){let y=new WeakRef(T);i.get(T).__ref=y,p.add(y),x.register(T,y,y)}function P(T){let y=i.get(T).__ref;y!==void 0&&(p.delete(y),x.unregister(y))}function O(T){U(T.target)}function B(T){V(T.target)}function U(T){T.removeEventListener("dispose",O),P(T),K(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&f.delete(T)}function V(T){T.removeEventListener("dispose",B),P(T),ee(T)}function X(){for(let T of p){let y=T.deref();y!==void 0&&(y.isRenderTarget===!0?V(y):U(y))}p.clear(),f.clear()}function K(T){let y=i.get(T);if(y.__webglInit===void 0)return;let k=T.source,ne=m.get(k);if(ne){let Q=ne[y.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&$(T),Object.keys(ne).length===0&&m.delete(k)}i.remove(T)}function $(T){let y=i.get(T);n.deleteTexture(y.__webglTexture);let k=T.source,ne=m.get(k);delete ne[y.__cacheKey],a.memory.textures--}function ee(T){let y=i.get(T);y.__depthDisposeCallback&&y.__depthDisposeCallback();let k=T.depthTexture;if(k&&k.renderTarget===T&&U(k),T.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(y.__webglFramebuffer[Q]))for(let he=0;he<y.__webglFramebuffer[Q].length;he++)n.deleteFramebuffer(y.__webglFramebuffer[Q][he]);else n.deleteFramebuffer(y.__webglFramebuffer[Q]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[Q])}else{if(Array.isArray(y.__webglFramebuffer))for(let Q=0;Q<y.__webglFramebuffer.length;Q++)n.deleteFramebuffer(y.__webglFramebuffer[Q]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Q=0;Q<y.__webglColorRenderbuffer.length;Q++)y.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[Q]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let ne=T.textures;for(let Q=0,he=ne.length;Q<he;Q++){let fe=i.get(ne[Q]);fe.__webglTexture&&(n.deleteTexture(fe.__webglTexture),a.memory.textures--),i.remove(ne[Q])}i.remove(T)}let q=0;function te(){q=0}function we(){return q}function Te(T){q=T}function Qe(){let T=q;return T>=s.maxTextures&&ze("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,T}function j(T){let y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.mipmapsAutoUpdate),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function Me(T,y){let k=i.get(T);if(T.isVideoTexture&&Wt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&k.__version!==T.version){let ne=T.image;if(ne===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{Lt(k,T,y);return}}else T.isExternalTexture&&(k.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+y)}function Re(T,y){let k=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){Lt(k,T,y);return}else T.isExternalTexture&&(k.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+y)}function Ue(T,y){let k=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){Lt(k,T,y);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+y)}function Se(T,y){let k=i.get(T);if(T.version>0&&k.__version!==T.version){$n(k,T,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+y)}let Xe={[Nr]:n.REPEAT,[Pi]:n.CLAMP_TO_EDGE,[Al]:n.MIRRORED_REPEAT},kt={[It]:n.NEAREST,[Jl]:n.NEAREST_MIPMAP_NEAREST,[Ru]:n.NEAREST_MIPMAP_LINEAR,[sn]:n.LINEAR,[Pp]:n.LINEAR_MIPMAP_NEAREST,[ss]:n.LINEAR_MIPMAP_LINEAR},Oe={[Dp]:n.NEVER,[Bu]:n.ALWAYS,[Up]:n.LESS,[Fu]:n.LEQUAL,[Fp]:n.EQUAL,[Ou]:n.GEQUAL,[Op]:n.GREATER,[Bp]:n.NOTEQUAL};function dt(T,y){let k=y.magFilter,ne=y.minFilter;if(y.type===Rn&&y.format!==Li&&y.format!==Fi&&e.has("OES_texture_float_linear")===!1&&((k!==It||ne!==It&&ne!==Jl)&&Ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=It,ne=ne!==It&&ne!==sn&&y.mipmaps.length>0?Jl:It),n.texParameteri(T,n.TEXTURE_WRAP_S,Xe[y.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,Xe[y.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,Xe[y.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,kt[k]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,kt[ne]),y.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,Oe[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===It||y.minFilter!==Ru&&y.minFilter!==ss||y.type===Rn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function At(T,y){let k=!1;T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",O),D(y));let ne=y.source,Q=m.get(ne);Q===void 0&&(Q={},m.set(ne,Q));let he=j(y);if(he!==T.__cacheKey){Q[he]===void 0&&(Q[he]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,k=!0),Q[he].usedTimes++;let fe=Q[T.__cacheKey];fe!==void 0&&(Q[T.__cacheKey].usedTimes--,fe.usedTimes===0&&$(y)),T.__cacheKey=he,T.__webglTexture=Q[he].texture}return k}function tt(T,y,k){return Math.floor(Math.floor(T/k)/y)}function tn(T,y,k,ne){let he=T.updateRanges;if(he.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,k,ne,y.data);else{he.sort((Ae,I)=>Ae.start-I.start);let fe=0;for(let Ae=1;Ae<he.length;Ae++){let I=he[fe],Y=he[Ae],ie=I.start+I.count,le=tt(Y.start,y.width,4),ge=tt(I.start,y.width,4);Y.start<=ie+1&&le===ge&&tt(Y.start+Y.count-1,y.width,4)===le?I.count=Math.max(I.count,Y.start+Y.count-I.start):(++fe,he[fe]=Y)}he.length=fe+1;let Z=t.getParameter(n.UNPACK_ROW_LENGTH),J=t.getParameter(n.UNPACK_SKIP_PIXELS),ue=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let Ae=0,I=he.length;Ae<I;Ae++){let Y=he[Ae],ie=Math.floor(Y.start/4),le=Math.ceil(Y.count/4),ge=ie%y.width,_e=Math.floor(ie/y.width),ke=le,se=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(n.UNPACK_SKIP_ROWS,_e),t.texSubImage2D(n.TEXTURE_2D,0,ge,_e,ke,se,k,ne,y.data)}T.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Z),t.pixelStorei(n.UNPACK_SKIP_PIXELS,J),t.pixelStorei(n.UNPACK_SKIP_ROWS,ue)}}function Lt(T,y,k){let ne=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ne=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ne=n.TEXTURE_3D);let Q=At(T,y),he=y.source;t.bindTexture(ne,T.__webglTexture,n.TEXTURE0+k);let fe=i.get(he);if(he.version!==fe.__version||Q===!0){if(t.activeTexture(n.TEXTURE0+k),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let se=it.getPrimaries(it.workingColorSpace),Ye=y.colorSpace===mi?null:it.getPrimaries(y.colorSpace),Le=y.colorSpace===mi||se===Ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le)}t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let J=S(y.image,!1,s.maxTextureSize);J=Be(y,J);let ue=r.convert(y.format,y.colorSpace),Ae=r.convert(y.type),I=b(y.internalFormat,ue,Ae,y.normalized,y.colorSpace,y.isVideoTexture);dt(ne,y);let Y,ie=y.mipmaps,le=y.isVideoTexture!==!0,ge=fe.__version===void 0||Q===!0,_e=he.dataReady,ke=E(y,J);if(y.isDepthTexture)I=_(y.format===Fi,y.type),ge&&(le?t.texStorage2D(n.TEXTURE_2D,1,I,J.width,J.height):t.texImage2D(n.TEXTURE_2D,0,I,J.width,J.height,0,ue,Ae,null));else if(y.isDataTexture)if(ie.length>0){le&&ge&&t.texStorage2D(n.TEXTURE_2D,ke,I,ie[0].width,ie[0].height);for(let se=0,Ye=ie.length;se<Ye;se++)Y=ie[se],le?_e&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,Y.width,Y.height,ue,Ae,Y.data):t.texImage2D(n.TEXTURE_2D,se,I,Y.width,Y.height,0,ue,Ae,Y.data);y.generateMipmaps=!1}else le?(ge&&t.texStorage2D(n.TEXTURE_2D,ke,I,J.width,J.height),_e&&tn(y,J,ue,Ae)):t.texImage2D(n.TEXTURE_2D,0,I,J.width,J.height,0,ue,Ae,J.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){le&&ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ke,I,ie[0].width,ie[0].height,J.depth);for(let se=0,Ye=ie.length;se<Ye;se++)if(Y=ie[se],y.format!==pi)if(ue!==null)if(le){if(_e)if(y.layerUpdates.size>0){let Le=qu(Y.width,Y.height,y.format,y.type);for(let ve of y.layerUpdates){let Je=Y.data.subarray(ve*Le/Y.data.BYTES_PER_ELEMENT,(ve+1)*Le/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,ve,Y.width,Y.height,1,ue,Je)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,Y.width,Y.height,J.depth,ue,Y.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,I,Y.width,Y.height,J.depth,0,Y.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?_e&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,Y.width,Y.height,J.depth,ue,Ae,Y.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,I,Y.width,Y.height,J.depth,0,ue,Ae,Y.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{le&&ge&&t.texStorage2D(n.TEXTURE_2D,ke,I,ie[0].width,ie[0].height);for(let se=0,Ye=ie.length;se<Ye;se++)Y=ie[se],y.format!==pi?ue!==null?le?_e&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,Y.width,Y.height,ue,Y.data):t.compressedTexImage2D(n.TEXTURE_2D,se,I,Y.width,Y.height,0,Y.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?_e&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,Y.width,Y.height,ue,Ae,Y.data):t.texImage2D(n.TEXTURE_2D,se,I,Y.width,Y.height,0,ue,Ae,Y.data)}else if(y.isDataArrayTexture)if(le){if(ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ke,I,J.width,J.height,J.depth),_e)if(y.layerUpdates.size>0){let se=qu(J.width,J.height,y.format,y.type);for(let Ye of y.layerUpdates){let Le=J.data.subarray(Ye*se/J.data.BYTES_PER_ELEMENT,(Ye+1)*se/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ye,J.width,J.height,1,ue,Ae,Le)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ue,Ae,J.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,I,J.width,J.height,J.depth,0,ue,Ae,J.data);else if(y.isData3DTexture)le?(ge&&t.texStorage3D(n.TEXTURE_3D,ke,I,J.width,J.height,J.depth),_e&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ue,Ae,J.data)):t.texImage3D(n.TEXTURE_3D,0,I,J.width,J.height,J.depth,0,ue,Ae,J.data);else if(y.isFramebufferTexture){if(ge)if(le)t.texStorage2D(n.TEXTURE_2D,ke,I,J.width,J.height);else{let se=J.width,Ye=J.height;for(let Le=0;Le<ke;Le++)t.texImage2D(n.TEXTURE_2D,Le,I,se,Ye,0,ue,Ae,null),se>>=1,Ye>>=1}}else if(y.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let se=n.canvas;if(se.getAttribute("content")!=="drawable"&&se.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==se){se.appendChild(J),f.add(y),se.onpaint=Je=>{let zt=Je.changedElements;for(let ii of f)zt.includes(ii.image)&&(ii.needsUpdate=!0)},se.requestPaint();return}let Ye;try{Ye=se.getElementImageDefaultSize(J)}catch(Je){if(Je.name!=="InvalidStateError")throw Je;se.requestPaint();return}let Le=Math.ceil(Ye.width),ve=Math.ceil(Ye.height);if(Le===0||ve===0)return;(ge||T.__width!==Le||T.__height!==ve)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Le,ve,0,n.RGBA,n.UNSIGNED_BYTE,null),T.__width=Le,T.__height=ve),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,J,{width:Le,height:ve}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ie.length>0){if(le&&ge){let se=Ge(ie[0]);t.texStorage2D(n.TEXTURE_2D,ke,I,se.width,se.height)}for(let se=0,Ye=ie.length;se<Ye;se++)Y=ie[se],le?_e&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,ue,Ae,Y):t.texImage2D(n.TEXTURE_2D,se,I,ue,Ae,Y);y.generateMipmaps=!1}else if(le){if(ge){let se=Ge(J);t.texStorage2D(n.TEXTURE_2D,ke,I,se.width,se.height)}_e&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,Ae,J)}else t.texImage2D(n.TEXTURE_2D,0,I,ue,Ae,J);C(y)&&y.mipmapsAutoUpdate===!0&&w(ne),fe.__version=he.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function $n(T,y,k){if(y.image.length!==6)return;let ne=At(T,y),Q=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+k);let he=i.get(Q);if(Q.version!==he.__version||ne===!0){t.activeTexture(n.TEXTURE0+k);let fe=it.getPrimaries(it.workingColorSpace),Z=y.colorSpace===mi?null:it.getPrimaries(y.colorSpace),J=y.colorSpace===mi||fe===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ue=y.isCompressedTexture||y.image[0].isCompressedTexture,Ae=y.image[0]&&y.image[0].isDataTexture,I=[];for(let ve=0;ve<6;ve++)!ue&&!Ae?I[ve]=S(y.image[ve],!0,s.maxCubemapSize):I[ve]=Ae?y.image[ve].image:y.image[ve],I[ve]=Be(y,I[ve]);let Y=I[0],ie=r.convert(y.format,y.colorSpace),le=r.convert(y.type),ge=b(y.internalFormat,ie,le,y.normalized,y.colorSpace),_e=y.isVideoTexture!==!0,ke=he.__version===void 0||ne===!0,se=Q.dataReady,Ye=E(y,Y);dt(n.TEXTURE_CUBE_MAP,y);let Le;if(y.isDepthTexture){if(ge=_(y.format===Fi,y.type),ke)if(_e)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ge,Y.width,Y.height);else for(let ve=0;ve<6;ve++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ge,Y.width,Y.height,0,ie,le,null)}else if(ue){_e&&ke&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ye,ge,Y.width,Y.height);for(let ve=0;ve<6;ve++){Le=I[ve].mipmaps;for(let Je=0;Je<Le.length;Je++){let zt=Le[Je];y.format!==pi?ie!==null?_e?se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Je,0,0,zt.width,zt.height,ie,zt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Je,ge,zt.width,zt.height,0,zt.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Je,0,0,zt.width,zt.height,ie,le,zt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Je,ge,zt.width,zt.height,0,ie,le,zt.data)}}}else{if(Le=y.mipmaps,_e&&ke){Le.length>0&&Ye++;let ve=Ge(I[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ye,ge,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(Ae){_e?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,I[ve].width,I[ve].height,ie,le,I[ve].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ge,I[ve].width,I[ve].height,0,ie,le,I[ve].data);for(let Je=0;Je<Le.length;Je++){let ii=Le[Je].image[ve].image;_e?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Je+1,0,0,ii.width,ii.height,ie,le,ii.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Je+1,ge,ii.width,ii.height,0,ie,le,ii.data)}}else{_e?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,ie,le,I[ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ge,ie,le,I[ve]);for(let Je=0;Je<Le.length;Je++){let zt=Le[Je];_e?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Je+1,0,0,ie,le,zt.image[ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Je+1,ge,ie,le,zt.image[ve])}}}C(y)&&y.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),he.__version=Q.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function Rt(T,y,k,ne,Q,he){let fe=r.convert(k.format,k.colorSpace),Z=r.convert(k.type),J=b(k.internalFormat,fe,Z,k.normalized,k.colorSpace),ue=i.get(y),Ae=i.get(k);if(Ae.__renderTarget=y,!ue.__hasExternalTextures){let I=Math.max(1,y.width>>he),Y=Math.max(1,y.height>>he);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,he,J,I,Y,y.depth,0,fe,Z,null):t.texImage2D(Q,he,J,I,Y,0,fe,Z,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),de(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,Q,Ae.__webglTexture,0,Pt(y)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ne,Q,Ae.__webglTexture,he),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ni(T,y,k){if(n.bindRenderbuffer(n.RENDERBUFFER,T),y.depthBuffer){let ne=y.depthTexture,Q=ne&&ne.isDepthTexture?ne.type:null,he=_(y.stencilBuffer,Q),fe=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;de(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pt(y),he,y.width,y.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pt(y),he,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,he,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,T)}else{let ne=y.textures;for(let Q=0;Q<ne.length;Q++){let he=ne[Q],fe=r.convert(he.format,he.colorSpace),Z=r.convert(he.type),J=b(he.internalFormat,fe,Z,he.normalized,he.colorSpace);de(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pt(y),J,y.width,y.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pt(y),J,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,J,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function nn(T,y,k){let ne=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(y.depthTexture);Q.__renderTarget=y;let he=ne?y.depthTexture.image[0]:y.depthTexture.image;(!Q.__webglTexture||he.width!==y.width||he.height!==y.height)&&(he.width=y.width,he.height=y.height,y.depthTexture.needsUpdate=!0),ne?Se(y.depthTexture,0):Me(y.depthTexture,0);let fe=Q.__webglTexture,Z=Pt(y),J=ne?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,ue=y.depthTexture.format===Fi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===Li)de(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,J,fe,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,ue,J,fe,0);else if(y.depthTexture.format===Fi)de(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,J,fe,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,ue,J,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Dn(T){let y=i.get(T),k=T.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==T.depthTexture){let ne=T.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ne){let Q=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ne.removeEventListener("dispose",Q)};ne.addEventListener("dispose",Q),y.__depthDisposeCallback=Q}y.__boundDepthTexture=ne}if(T.depthTexture&&!y.__autoAllocateDepthBuffer)if(k)for(let ne=0;ne<6;ne++)nn(y.__webglFramebuffer[ne],T,ne);else T.texture.mipmaps.length>0?nn(y.__webglFramebuffer[0],T,0):nn(y.__webglFramebuffer,T,0);else if(k){y.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[ne]),y.__webglDepthbuffer[ne]===void 0)y.__webglDepthbuffer[ne]=n.createRenderbuffer(),ni(y.__webglDepthbuffer[ne],T,!1);else{let Q=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=y.__webglDepthbuffer[ne];n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,he)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),ni(y.__webglDepthbuffer,T,!1);else{let Q=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,he)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function qn(T,y,k){let ne=i.get(T);y!==void 0&&Rt(ne.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&Dn(T)}function Yn(T){let y=T.texture,k=i.get(T),ne=i.get(y);T.addEventListener("dispose",B),D(T);let Q=T.textures,he=T.isWebGLCubeRenderTarget===!0,fe=Q.length>1;if(fe||(ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture()),ne.__version=y.version,a.memory.textures++),he){k.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(y.mipmaps.length>0){k.__webglFramebuffer[Z]=[];for(let J=0;J<y.mipmaps.length;J++)k.__webglFramebuffer[Z][J]=n.createFramebuffer()}else k.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(y.mipmaps.length>0){k.__webglFramebuffer=[];for(let Z=0;Z<y.mipmaps.length;Z++)k.__webglFramebuffer[Z]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(fe)for(let Z=0,J=Q.length;Z<J;Z++){let ue=i.get(Q[Z]);ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture(),a.memory.textures++)}if(T.samples>0&&de(T)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Z=0;Z<Q.length;Z++){let J=Q[Z];k.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[Z]);let ue=r.convert(J.format,J.colorSpace),Ae=r.convert(J.type),I=b(J.internalFormat,ue,Ae,J.normalized,J.colorSpace,T.isXRRenderTarget===!0),Y=Pt(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Y,I,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,k.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),ni(k.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(he){t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture),dt(n.TEXTURE_CUBE_MAP,y);for(let Z=0;Z<6;Z++)if(y.mipmaps.length>0)for(let J=0;J<y.mipmaps.length;J++)Rt(k.__webglFramebuffer[Z][J],T,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else Rt(k.__webglFramebuffer[Z],T,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);C(y)?w(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let Z=0,J=Q.length;Z<J;Z++){let ue=Q[Z],Ae=i.get(ue),I=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(I=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(I,Ae.__webglTexture),dt(I,ue),Rt(k.__webglFramebuffer,T,ue,n.COLOR_ATTACHMENT0+Z,I,0),C(ue)&&w(I)}t.unbindTexture()}else{let Z=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Z=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Z,ne.__webglTexture),dt(Z,y),y.mipmaps.length>0)for(let J=0;J<y.mipmaps.length;J++)Rt(k.__webglFramebuffer[J],T,y,n.COLOR_ATTACHMENT0,Z,J);else Rt(k.__webglFramebuffer,T,y,n.COLOR_ATTACHMENT0,Z,0);C(y)?w(Z):y.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&Dn(T)}function F(T){let y=T.textures;for(let k=0,ne=y.length;k<ne;k++){let Q=y[k];if(C(Q)&&Q.mipmapsAutoUpdate===!0){let he=R(T),fe=i.get(Q).__webglTexture;t.bindTexture(he,fe),w(he),t.unbindTexture()}}}let Zn=[];function Ct(T){if(T.samples>0){if(de(T)===!1){let y=T.textures,k=T.width,ne=T.height,Q=n.COLOR_BUFFER_BIT,he=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=i.get(T),Z=y.length>1;if(Z)for(let ue=0;ue<y.length;ue++)t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let ue=0;ue<y.length;ue++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,fe.__webglColorRenderbuffer[ue]);let Ae=i.get(y[ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ae,0)}n.blitFramebuffer(0,0,k,ne,0,0,k,ne,Q,n.NEAREST),l===!0&&(Zn.length=0,Zn.push(n.COLOR_ATTACHMENT0+ue),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Zn.push(he),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Zn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let ue=0;ue<y.length;ue++){t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,fe.__webglColorRenderbuffer[ue]);let Ae=i.get(y[ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,Ae,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let y=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function Pt(T){return Math.min(s.maxSamples,T.samples)}function de(T){let y=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Wt(T){let y=a.render.frame;h.get(T)!==y&&(h.set(T,y),T.update())}function Be(T,y){let k=T.colorSpace,ne=T.format,Q=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||k!==ci&&k!==mi&&(it.getTransfer(k)===ht?(ne!==pi||Q!==An)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Fe("WebGLTextures: Unsupported texture color space:",k)),y}function Ge(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Qe,this.resetTextureUnits=te,this.getTextureUnits=we,this.setTextureUnits=Te,this.setTexture2D=Me,this.setTexture2DArray=Re,this.setTexture3D=Ue,this.setTextureCube=Se,this.rebindTextures=qn,this.setupRenderTarget=Yn,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=Dn,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=de,this.dispose=X}function KM(n,e){function t(i,s=mi){let r,a=it.getTransfer(s);if(i===An)return n.UNSIGNED_BYTE;if(i===jl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ql)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Iu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Lu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Cu)return n.BYTE;if(i===Pu)return n.SHORT;if(i===Yr)return n.UNSIGNED_SHORT;if(i===Kl)return n.INT;if(i===di)return n.UNSIGNED_INT;if(i===Rn)return n.FLOAT;if(i===fi)return n.HALF_FLOAT;if(i===Nu)return n.ALPHA;if(i===Du)return n.RGB;if(i===pi)return n.RGBA;if(i===Li)return n.DEPTH_COMPONENT;if(i===Fi)return n.DEPTH_STENCIL;if(i===Uu)return n.RED;if(i===ec)return n.RED_INTEGER;if(i===Ps)return n.RG;if(i===tc)return n.RG_INTEGER;if(i===nc)return n.RGBA_INTEGER;if(i===ao||i===oo||i===lo||i===co)if(a===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ic||i===sc||i===rc||i===ac)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ic)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===rc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ac)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===oc||i===lc||i===cc||i===hc||i===uc||i===ho||i===dc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===oc||i===lc)return a===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===cc)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===hc)return r.COMPRESSED_R11_EAC;if(i===uc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ho)return r.COMPRESSED_RG11_EAC;if(i===dc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===fc||i===pc||i===mc||i===gc||i===xc||i===_c||i===vc||i===yc||i===Mc||i===Sc||i===bc||i===wc||i===Ec||i===Tc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===fc)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===pc)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===mc)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gc)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xc)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===_c)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vc)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yc)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Mc)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Sc)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bc)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wc)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ec)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Tc)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ac||i===Rc||i===Cc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ac)return a===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Rc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Cc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Pc||i===Ic||i===uo||i===Lc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Pc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ic)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===uo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===er?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function tS(n,e){function t(d,g){d.matrixAutoUpdate===!0&&d.updateMatrix(),g.value.copy(d.matrix)}function i(d,g){g.color.getRGB(d.fogColor.value,Wu(n)),g.isFog?(d.fogNear.value=g.near,d.fogFar.value=g.far):g.isFogExp2&&(d.fogDensity.value=g.density)}function s(d,g,S,C,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(d,g):g.isMeshLambertMaterial?(r(d,g),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(d,g),f(d,g)):g.isMeshPhongMaterial?(r(d,g),h(d,g),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(d,g),u(d,g),g.isMeshPhysicalMaterial&&m(d,g,w)):g.isMeshMatcapMaterial?(r(d,g),p(d,g)):g.isMeshDepthMaterial?r(d,g):g.isMeshDistanceMaterial?(r(d,g),x(d,g)):g.isMeshNormalMaterial?r(d,g):g.isLineBasicMaterial?(a(d,g),g.isLineDashedMaterial&&o(d,g)):g.isPointsMaterial?l(d,g,S,C):g.isSpriteMaterial?c(d,g):g.isShadowMaterial?(d.color.value.copy(g.color),d.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(d,g){d.opacity.value=g.opacity,g.color&&d.diffuse.value.copy(g.color),g.emissive&&d.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(d.map.value=g.map,t(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,t(g.alphaMap,d.alphaMapTransform)),g.bumpMap&&(d.bumpMap.value=g.bumpMap,t(g.bumpMap,d.bumpMapTransform),d.bumpScale.value=g.bumpScale,g.side===_n&&(d.bumpScale.value*=-1)),g.normalMap&&(d.normalMap.value=g.normalMap,t(g.normalMap,d.normalMapTransform),d.normalScale.value.copy(g.normalScale),g.side===_n&&d.normalScale.value.negate()),g.displacementMap&&(d.displacementMap.value=g.displacementMap,t(g.displacementMap,d.displacementMapTransform),d.displacementScale.value=g.displacementScale,d.displacementBias.value=g.displacementBias),g.emissiveMap&&(d.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,d.emissiveMapTransform)),g.specularMap&&(d.specularMap.value=g.specularMap,t(g.specularMap,d.specularMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest);let S=e.get(g),C=S.envMap,w=S.envMapRotation;C&&(d.envMap.value=C,d.envMapRotation.value.setFromMatrix4(eS.makeRotationFromEuler(w)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Tm),d.reflectivity.value=g.reflectivity,d.ior.value=g.ior,d.refractionRatio.value=g.refractionRatio),g.lightMap&&(d.lightMap.value=g.lightMap,d.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,d.lightMapTransform)),g.aoMap&&(d.aoMap.value=g.aoMap,d.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,d.aoMapTransform))}function a(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,g.map&&(d.map.value=g.map,t(g.map,d.mapTransform))}function o(d,g){d.dashSize.value=g.dashSize,d.totalSize.value=g.dashSize+g.gapSize,d.scale.value=g.scale}function l(d,g,S,C){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.size.value=g.size*S,d.scale.value=C*.5,g.map&&(d.map.value=g.map,t(g.map,d.uvTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,t(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}function c(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.rotation.value=g.rotation,g.map&&(d.map.value=g.map,t(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,t(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}function h(d,g){d.specular.value.copy(g.specular),d.shininess.value=Math.max(g.shininess,1e-4)}function f(d,g){g.gradientMap&&(d.gradientMap.value=g.gradientMap)}function u(d,g){d.metalness.value=g.metalness,g.metalnessMap&&(d.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,d.metalnessMapTransform)),d.roughness.value=g.roughness,g.roughnessMap&&(d.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,d.roughnessMapTransform)),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)}function m(d,g,S){d.ior.value=g.ior,g.diffuseRoughness>0&&(d.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),g.sheen>0&&(d.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),d.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(d.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,d.sheenColorMapTransform)),g.sheenRoughnessMap&&(d.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,d.sheenRoughnessMapTransform))),g.clearcoat>0&&(d.clearcoat.value=g.clearcoat,d.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(d.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,d.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(d.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===_n&&d.clearcoatNormalScale.value.negate())),g.dispersion>0&&(d.dispersion.value=g.dispersion),g.retroreflectivity>0&&(d.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(d.iridescence.value=g.iridescence,d.iridescenceIOR.value=g.iridescenceIOR,d.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(d.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,d.iridescenceMapTransform)),g.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),g.transmission>0&&(d.transmission.value=g.transmission,d.transmissionSamplerMap.value=S.texture,d.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(d.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,d.transmissionMapTransform)),d.thickness.value=g.thickness,g.thicknessMap&&(d.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=g.attenuationDistance,d.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(d.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(d.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=g.specularIntensity,d.specularColor.value.copy(g.specularColor),g.specularColorMap&&(d.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,d.specularColorMapTransform)),g.specularIntensityMap&&(d.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,d.specularIntensityMapTransform))}function p(d,g){g.matcap&&(d.matcap.value=g.matcap)}function x(d,g){let S=e.get(g).light;d.referencePosition.value.setFromMatrixPosition(S.matrixWorld),d.nearDistance.value=S.shadow.camera.near,d.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function nS(n,e,t,i){let s={},r={};function a(S,C){let w=C.program;i.uniformBlockBinding(S,w,s[S.id])}function o(S,C){let w=s[S.id];w===void 0&&(p(S),w=l(S),s[S.id]=w,S.addEventListener("dispose",d));let R=C.program;i.updateUBOMapping(S,R);let b=e.render.frame;r[S.id]!==b&&(c(S),r[S.id]=b)}function l(S){let C=n.createBuffer(),w=S.__size,R=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,C),n.bufferData(n.UNIFORM_BUFFER,w,R),n.bindBuffer(n.UNIFORM_BUFFER,null),C}function c(S){let C=s[S.id],w=S.uniforms,R=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,C);for(let b=0,_=w.length;b<_;b++){let E=w[b];if(Array.isArray(E))for(let D=0,P=E.length;D<P;D++)h(E[D],b,D,R);else h(E,b,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(S,C,w,R){if(u(S,C,w,R)===!0){let b=S.__offset,_=S.value;if(Array.isArray(_)){let E=0;for(let D=0;D<_.length;D++){let P=_[D],O=x(P,!0);f(P,S.__data,E),E+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,S.__data)}}function f(S,C,w){typeof S=="number"||typeof S=="boolean"?C[w]=S:S.isMatrix3?(C[w]=S.elements[0],C[w+1]=S.elements[1],C[w+2]=S.elements[2],C[w+3]=0,C[w+4]=S.elements[3],C[w+5]=S.elements[4],C[w+6]=S.elements[5],C[w+7]=0,C[w+8]=S.elements[6],C[w+9]=S.elements[7],C[w+10]=S.elements[8],C[w+11]=0):ArrayBuffer.isView(S)?C.set(S.subarray(0,C.length-w),w):S.toArray(C,w)}function u(S,C,w,R){let b=S.value,_=C+"_"+w;if(Array.isArray(b)){R[_]===void 0&&(R[_]=[]);let E=R[_],D=!1;for(let P=0;P<b.length;P++)m(b[P],E,P)===!0&&(D=!0);return D}return m(b,R,_)}function m(S,C,w){if(C[w]===void 0)return typeof S=="number"||typeof S=="boolean"?C[w]=S:ArrayBuffer.isView(S)?C[w]=S.slice():C[w]=S.clone(),!0;{let R=C[w];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return C[w]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(R.equals(S)===!1)return R.copy(S),!0}}return!1}function p(S){let C=S.uniforms,w=0,R=16;for(let _=0,E=C.length;_<E;_++){let D=Array.isArray(C[_])?C[_]:[C[_]];for(let P=0,O=D.length;P<O;P++){let B=D[P],U=Array.isArray(B.value)?B.value:[B.value],V=Array.isArray(C[_])||Array.isArray(B.value),X=w;for(let $=0,ee=U.length;$<ee;$++){let q=U[$],te=x(q,V),we=w%R,Te=we%te.boundary,Qe=we+Te;w+=Te,Qe!==0&&R-Qe<te.storage&&(w+=R-Qe),$===0&&(X=w),w+=te.storage}let K=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new K((w-X)/Float32Array.BYTES_PER_ELEMENT),B.__offset=X}}let b=w%R;return b>0&&(w+=R-b),S.__size=w,S.__cache={},this}function x(S,C){let w={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(w.boundary=4,w.storage=4):S.isVector2?(w.boundary=8,w.storage=8):S.isVector3||S.isColor?(w.boundary=16,w.storage=12):S.isVector4?(w.boundary=16,w.storage=16):S.isMatrix3?(w.boundary=16,w.storage=48):S.isMatrix4?(w.boundary=16,w.storage=64):S.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(w.boundary=16,w.storage=S.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",S),C===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function d(S){let C=S.target;C.removeEventListener("dispose",d),n.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function g(){for(let S in s)n.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:g}}function sS(){return Oi===null&&(Oi=new Hr(iS,16,16,Ps,fi),Oi.name="DFG_LUT",Oi.minFilter=sn,Oi.magFilter=sn,Oi.wrapS=Pi,Oi.wrapT=Pi,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}var _x,vx,yx,Mx,Sx,bx,wx,Ex,Tx,Ax,Rx,Cx,Px,Ix,Lx,Nx,Dx,Ux,Fx,Ox,Bx,kx,zx,Vx,Hx,Gx,Wx,Xx,$x,qx,Yx,Zx,Jx,Kx,jx,Qx,e_,t_,n_,i_,s_,r_,a_,o_,l_,c_,h_,u_,d_,f_,p_,m_,g_,x_,__,v_,y_,M_,S_,b_,w_,E_,T_,A_,R_,C_,P_,I_,L_,N_,D_,U_,F_,O_,B_,k_,z_,V_,H_,G_,W_,X_,$_,q_,Y_,Z_,J_,K_,j_,Q_,ev,tv,nv,iv,sv,rv,av,ov,lv,cv,hv,uv,dv,fv,pv,mv,gv,xv,_v,vv,yv,Mv,Sv,bv,wv,Ev,Tv,Av,Rv,Cv,Pv,Iv,Lv,Nv,Dv,Uv,Fv,Ov,Bv,kv,zv,Vv,Hv,Gv,Wv,Xv,$v,qv,Yv,Zv,Jv,qe,xo,Fc,Kv,Kp,jv,Ku,ye,Bi,Dc,ey,xm,jp,ay,oy,_m,vm,ly,cy,hy,Bc,My,ym,Mm,Sm,bm,wm,Em,Qp,em,tm,nm,im,ju,Qu,ed,Zu,Jr,hM,uM,am,mM,Uc,MM,bM,EM,AM,CM,LM,nd,id,zM,WM,XM,$M,qM,mm,mo,Ju,jM,QM,sd,rd,eS,Tm,iS,Oi,kc,Cn=Vt(()=>{Yu();Yu();_x=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vx=`#ifdef USE_ALPHAHASH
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
#endif`,yx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wx=`#ifdef USE_AOMAP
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
#endif`,Ex=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tx=`#ifdef USE_BATCHING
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
#endif`,Ax=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Px=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ix=`#ifdef USE_IRIDESCENCE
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
#endif`,Lx=`#ifdef USE_BUMPMAP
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
#endif`,Nx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Vx=`#define PI 3.141592653589793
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
} // validated`,Hx=`vec3 transformedNormal = objectNormal;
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
#endif`,Gx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$x=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zx=`#ifdef USE_ENVMAP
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
#endif`,Jx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Kx=`#ifdef USE_ENVMAP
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
#endif`,jx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qx=`#ifdef USE_ENVMAP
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
#endif`,e_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,t_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,n_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,i_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,s_=`#ifdef USE_GRADIENTMAP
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
}`,r_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,a_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,o_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,l_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,c_=`#ifdef USE_ANISOTROPY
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
#endif`,h_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,u_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,d_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,f_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,p_=`PhysicalMaterial material;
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
#endif`,m_=`uniform sampler2D dfgLUT;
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
}`,g_=`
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
#endif`,x_=`#if defined( RE_IndirectDiffuse )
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
#endif`,__=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,v_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,y_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,M_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,w_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,E_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,T_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,A_=`#if defined( USE_POINTS_UV )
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
#endif`,R_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,C_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,P_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,I_=`#if defined( USE_MORPHCOLORS )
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
#endif`,L_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N_=`#ifdef USE_MORPHTARGETS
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
#endif`,D_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,F_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,O_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,z_=`#ifdef USE_NORMALMAP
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
#endif`,V_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,H_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,G_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,W_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,X_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,q_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Y_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Z_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,J_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,K_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,j_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Q_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ev=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nv=`float getShadowMask() {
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
}`,iv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sv=`#ifdef USE_SKINNING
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
#endif`,rv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,av=`#ifdef USE_SKINNING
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
#endif`,ov=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,uv=`#ifdef USE_TRANSMISSION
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
#endif`,dv=`#ifdef USE_TRANSMISSION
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
#endif`,fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_v=`uniform sampler2D t2D;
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
}`,vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yv=`uniform float backgroundBlurriness;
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
}`,Mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bv=`#include <common>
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
}`,wv=`#if DEPTH_PACKING == 3200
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
}`,Ev=`#define DISTANCE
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
}`,Tv=`#define DISTANCE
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
}`,Av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cv=`uniform float scale;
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
}`,Pv=`uniform vec3 diffuse;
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
}`,Iv=`#include <common>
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
}`,Lv=`uniform vec3 diffuse;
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
}`,Nv=`#define LAMBERT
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
}`,Dv=`#define LAMBERT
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
}`,Uv=`#define MATCAP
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
}`,Fv=`#define MATCAP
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
}`,Ov=`#define NORMAL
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
}`,Bv=`#define NORMAL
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
}`,kv=`#define PHONG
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
}`,zv=`#define PHONG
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
}`,Vv=`#define STANDARD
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
}`,Hv=`#define STANDARD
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
}`,Gv=`#define TOON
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
}`,Wv=`#define TOON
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
}`,Xv=`uniform float size;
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
}`,$v=`uniform vec3 diffuse;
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
}`,qv=`#include <common>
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
}`,Yv=`uniform vec3 color;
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
}`,Zv=`uniform float rotation;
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
}`,Jv=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:_x,alphahash_pars_fragment:vx,alphamap_fragment:yx,alphamap_pars_fragment:Mx,alphatest_fragment:Sx,alphatest_pars_fragment:bx,aomap_fragment:wx,aomap_pars_fragment:Ex,batching_pars_vertex:Tx,batching_vertex:Ax,begin_vertex:Rx,beginnormal_vertex:Cx,bsdfs:Px,iridescence_fragment:Ix,bumpmap_pars_fragment:Lx,clipping_planes_fragment:Nx,clipping_planes_pars_fragment:Dx,clipping_planes_pars_vertex:Ux,clipping_planes_vertex:Fx,color_fragment:Ox,color_pars_fragment:Bx,color_pars_vertex:kx,color_vertex:zx,common:Vx,defaultnormal_vertex:Hx,displacementmap_pars_vertex:Gx,displacementmap_vertex:Wx,emissivemap_fragment:Xx,emissivemap_pars_fragment:$x,colorspace_fragment:qx,colorspace_pars_fragment:Yx,envmap_fragment:Zx,envmap_common_pars_fragment:Jx,envmap_pars_fragment:Kx,envmap_pars_vertex:jx,envmap_physical_pars_fragment:c_,envmap_vertex:Qx,fog_vertex:e_,fog_pars_vertex:t_,fog_fragment:n_,fog_pars_fragment:i_,gradientmap_pars_fragment:s_,lightmap_pars_fragment:r_,lights_lambert_fragment:a_,lights_lambert_pars_fragment:o_,lights_pars_begin:l_,lights_toon_fragment:h_,lights_toon_pars_fragment:u_,lights_phong_fragment:d_,lights_phong_pars_fragment:f_,lights_physical_fragment:p_,lights_physical_pars_fragment:m_,lights_fragment_begin:g_,lights_fragment_maps:x_,lights_fragment_end:__,lightprobes_pars_fragment:v_,logdepthbuf_fragment:y_,logdepthbuf_pars_fragment:M_,logdepthbuf_pars_vertex:S_,logdepthbuf_vertex:b_,map_fragment:w_,map_pars_fragment:E_,map_particle_fragment:T_,map_particle_pars_fragment:A_,metalnessmap_fragment:R_,metalnessmap_pars_fragment:C_,morphinstance_vertex:P_,morphcolor_vertex:I_,morphnormal_vertex:L_,morphtarget_pars_vertex:N_,morphtarget_vertex:D_,normal_fragment_begin:U_,normal_fragment_maps:F_,normal_pars_fragment:O_,normal_pars_vertex:B_,normal_vertex:k_,normalmap_pars_fragment:z_,clearcoat_normal_fragment_begin:V_,clearcoat_normal_fragment_maps:H_,clearcoat_pars_fragment:G_,iridescence_pars_fragment:W_,opaque_fragment:X_,packing:$_,premultiplied_alpha_fragment:q_,project_vertex:Y_,dithering_fragment:Z_,dithering_pars_fragment:J_,roughnessmap_fragment:K_,roughnessmap_pars_fragment:j_,shadowmap_pars_fragment:Q_,shadowmap_pars_vertex:ev,shadowmap_vertex:tv,shadowmask_pars_fragment:nv,skinbase_vertex:iv,skinning_pars_vertex:sv,skinning_vertex:rv,skinnormal_vertex:av,specularmap_fragment:ov,specularmap_pars_fragment:lv,tonemapping_fragment:cv,tonemapping_pars_fragment:hv,transmission_fragment:uv,transmission_pars_fragment:dv,uv_pars_fragment:fv,uv_pars_vertex:pv,uv_vertex:mv,worldpos_vertex:gv,background_vert:xv,background_frag:_v,backgroundCube_vert:vv,backgroundCube_frag:yv,cube_vert:Mv,cube_frag:Sv,depth_vert:bv,depth_frag:wv,distance_vert:Ev,distance_frag:Tv,equirect_vert:Av,equirect_frag:Rv,linedashed_vert:Cv,linedashed_frag:Pv,meshbasic_vert:Iv,meshbasic_frag:Lv,meshlambert_vert:Nv,meshlambert_frag:Dv,meshmatcap_vert:Uv,meshmatcap_frag:Fv,meshnormal_vert:Ov,meshnormal_frag:Bv,meshphong_vert:kv,meshphong_frag:zv,meshphysical_vert:Vv,meshphysical_frag:Hv,meshtoon_vert:Gv,meshtoon_frag:Wv,points_vert:Xv,points_frag:$v,shadow_vert:qv,shadow_frag:Yv,sprite_vert:Zv,sprite_frag:Jv},xo=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ya(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gr(5,5,5),r=new hn({name:"CubemapFromEquirect",uniforms:tr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_n,blending:js});r.uniforms.tEquirect.value=t;let a=new Ft(s,r),o=t.minFilter;return t.minFilter===ss&&(t.minFilter=sn),new Xr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Fc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Xr(1,10,null),this._boxMesh=new Ft(new Gr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===is||e.mapping===Cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};Kv=256,Kp=256,jv=512,Ku=class{constructor(e){this._cubeMapGenerator=new Fc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(po(6/r),16),Kv),o=Math.min(2*a,Kp),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Oc(a,!1,!1),i.texture.minFilter=sn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Qv());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===is||e.mapping===Cs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(po(s),Kp),jv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Oc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};ye={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Bi={basic:{uniforms:un([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:un([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new $e(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:un([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:un([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:un([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new $e(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:un([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:un([ye.points,ye.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:un([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:un([ye.common,ye.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:un([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:un([ye.sprite,ye.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:un([ye.common,ye.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:un([ye.lights,ye.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Bi.physical={uniforms:un([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};Dc={r:0,b:0,g:0},ey=new ft,xm=new He;xm.set(-1,0,0,0,1,0,0,0,1);jp=256,ay=3,oy=20,_m=256,vm=16,ly=3,cy=new N,hy=new $e,Bc=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Fc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=cy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,m=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(hy));let d=new Xr(i,s,h);return d.position.copy(o),d.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=m,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(jp,po(e))}_fromTexture(e,t){e.mapping===is||e.mapping===Cs?this._setSize(e.image.length===0?jp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Oc(e,!1,!1),i=Math.log2(e)-ay;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Oc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=uy(),this._integrationMaterial=dy());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/vm);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-ly)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(_m*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=fy());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};My={[Mu]:"LINEAR_TONE_MAPPING",[Su]:"REINHARD_TONE_MAPPING",[bu]:"CINEON_TONE_MAPPING",[wu]:"ACES_FILMIC_TONE_MAPPING",[Eu]:"AGX_TONE_MAPPING",[Tu]:"NEUTRAL_TONE_MAPPING",[io]:"CUSTOM_TONE_MAPPING"};ym=new wn,Mm=new hi(1,1),Sm=new Za(1),bm=new Ga,wm=new Il,Em=new Ya,Qp=[],em=[],tm=new Float32Array(16),nm=new Float32Array(9),im=new Float32Array(4);ju=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Hy(t.type)}},Qu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lM(t.type)}},ed=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Zu=/(\w+)(\])?(\[|\.)?/g;Jr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);cM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};hM=37297,uM=0;am=new He;mM={[Mu]:"Linear",[Su]:"Reinhard",[bu]:"Cineon",[wu]:"ACESFilmic",[Eu]:"AgX",[Tu]:"Neutral",[io]:"Custom"};Uc=new N;MM=/^[ \t]*#include +<([\w\d./]+)>/gm;bM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;EM={[Ks]:"SHADOWMAP_TYPE_PCF",[$r]:"SHADOWMAP_TYPE_VSM"};AM={[Cs]:"ENVMAP_MODE_REFRACTION"};CM={[yu]:"ENVMAP_BLENDING_MULTIPLY",[Rp]:"ENVMAP_BLENDING_MIX",[Cp]:"ENVMAP_BLENDING_ADD"};LM=0,nd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new id(e),t.set(e,i)),i}},id=class{constructor(e){this.id=LM++,this.code=e,this.usedTimes=0}};zM=0;WM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,XM=`uniform sampler2D shadow_pass;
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
}`,$M=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],qM=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],mm=new ft,mo=new N,Ju=new N;jM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,QM=`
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

}`,sd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ja(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new hn({vertexShader:jM,fragmentShader:QM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ft(new ts(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rd=class extends Ni{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,m=null,p=null,x=typeof XRWebGLBinding<"u",d=new sd,g={},S=t.getContextAttributes(),C=null,w=null,R=[],b=[],_=new We,E=null,D=null,P=new pn;P.viewport=new mt;let O=new pn;O.viewport=new mt;let B=[P,O],U=new Zl,V=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let Me=R[j];return Me===void 0&&(Me=new kr,R[j]=Me),Me.getTargetRaySpace()},this.getControllerGrip=function(j){let Me=R[j];return Me===void 0&&(Me=new kr,R[j]=Me),Me.getGripSpace()},this.getHand=function(j){let Me=R[j];return Me===void 0&&(Me=new kr,R[j]=Me),Me.getHandSpace()};function K(j){let Me=b.indexOf(j.inputSource);if(Me===-1)return;let Re=R[Me];Re!==void 0&&(Re.update(j.inputSource,j.frame,c||a),Re.dispatchEvent({type:j.type,data:j.inputSource}))}function $(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",ee);for(let j=0;j<R.length;j++){let Me=b[j];Me!==null&&(b[j]=null,R[j].disconnect(Me))}V=null,X=null,d.reset();for(let j in g)delete g[j];if(e.setRenderTarget(C),m=null,u=null,f=null,s=null,w=null,Qe.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(_.width,_.height,!1),D!==null){let j=D.camera;j.fov=D.fov,j.zoom=D.zoom,j.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",$),s.addEventListener("inputsourceschange",ee),S.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,Ue=null,Se=null;S.depth&&(Se=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=S.stencil?Fi:Li,Ue=S.stencil?er:di);let Xe={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Xe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new gn(u.textureWidth,u.textureHeight,{format:pi,type:An,depthTexture:new hi(u.textureWidth,u.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Re={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,Re),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new gn(m.framebufferWidth,m.framebufferHeight,{format:pi,type:An,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Qe.setContext(s),Qe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function ee(j){for(let Me=0;Me<j.removed.length;Me++){let Re=j.removed[Me],Ue=b.indexOf(Re);Ue>=0&&(b[Ue]=null,R[Ue].disconnect(Re))}for(let Me=0;Me<j.added.length;Me++){let Re=j.added[Me],Ue=b.indexOf(Re);if(Ue===-1){for(let Xe=0;Xe<R.length;Xe++)if(Xe>=b.length){b.push(Re),Ue=Xe;break}else if(b[Xe]===null){b[Xe]=Re,Ue=Xe;break}if(Ue===-1)break}let Se=R[Ue];Se&&Se.connect(Re)}}function q(j,Me){Me===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(Me.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let Me=j.near,Re=j.far;d.texture!==null&&(d.depthNear>0&&(Me=d.depthNear),d.depthFar>0&&(Re=d.depthFar)),U.near=O.near=P.near=Me,U.far=O.far=P.far=Re,(V!==U.near||X!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),V=U.near,X=U.far),U.layers.mask=j.layers.mask|6,P.layers.mask=U.layers.mask&-5,O.layers.mask=U.layers.mask&-3;let Ue=j.parent,Se=U.cameras;q(U,Ue);for(let Xe=0;Xe<Se.length;Xe++)q(Se[Xe],Ue);U.projectionMatrix.copy(P.projectionMatrix),U.projectionMatrixInverse.copy(P.projectionMatrixInverse),D===null&&j.isPerspectiveCamera&&(D={camera:j,fov:j.fov,zoom:j.zoom}),te(j,U,Ue)};function te(j,Me,Re){Re===null?j.matrix.copy(Me.matrixWorld):(j.matrix.copy(Re.matrixWorld),j.matrix.invert(),j.matrix.multiply(Me.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(Me.projectionMatrix),j.projectionMatrixInverse.copy(Me.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Fr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=j)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(U)},this.getCameraTexture=function(j){return g[j]};let we=null;function Te(j,Me){if(h=Me.getViewerPose(c||a),p=Me,h!==null){let Re=h.views;m!==null&&(e.setRenderTargetFramebuffer(w,m.framebuffer),e.setRenderTarget(w));let Ue=!1;Re.length!==U.cameras.length&&(U.cameras.length=0,Ue=!0);for(let Oe=0;Oe<Re.length;Oe++){let dt=Re[Oe],At=null;if(m!==null)At=m.getViewport(dt);else{let tn=f.getViewSubImage(u,dt);At=tn.viewport,Oe===0&&(e.setRenderTargetTextures(w,tn.colorTexture,tn.depthStencilTexture),e.setRenderTarget(w))}let tt=B[Oe];tt===void 0&&(tt=new pn,tt.layers.enable(Oe),tt.viewport=new mt,B[Oe]=tt),tt.matrix.fromArray(dt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(dt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(At.x,At.y,At.width,At.height),Oe===0&&(U.matrix.copy(tt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ue===!0&&U.cameras.push(tt)}let Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let Oe=f.getDepthInformation(Re[0]);Oe&&Oe.isValid&&Oe.texture&&d.init(Oe,s.renderState)}if(Se&&Se.includes("camera-access")&&x){e.state.unbindTexture(),f=i.getBinding();for(let Oe=0;Oe<Re.length;Oe++){let dt=Re[Oe].camera;if(dt){let At=g[dt];At||(At=new Ja,g[dt]=At);let tt=f.getCameraImage(dt);At.sourceTexture=tt}}}}for(let Re=0;Re<R.length;Re++){let Ue=b[Re],Se=R[Re];Ue!==null&&Se!==void 0&&Se.update(Ue,Me,c||a)}we&&we(j,Me),Me.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Me}),p=null}let Qe=new gm;Qe.setAnimationLoop(Te),this.setAnimationLoop=function(j){we=j},this.dispose=function(){}}},eS=new ft,Tm=new He;Tm.set(-1,0,0,0,1,0,0,0,1);iS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Oi=null;kc=class{constructor(e={}){let{canvas:t=zp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:m=An}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=m,d=new Set([nc,tc,ec]),g=new Set([An,di,Yr,er,jl,Ql]),S=new Uint32Array(4),C=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,b=null,_=[],E=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,O=!1,B=null,U=null,V=null,X=null;this._outputColorSpace=$t;let K=0,$=0,ee=null,q=-1,te=null,we=new mt,Te=new mt,Qe=null,j=new $e(0),Me=0,Re=t.width,Ue=t.height,Se=1,Xe=null,kt=null,Oe=new mt(0,0,Re,Ue),dt=new mt(0,0,Re,Ue),At=!1,tt=new Es,tn=new Nl,Lt=!1,$n=!1,Rt=new ft,ni=new N,nn=new mt,Dn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qn=!1;function Yn(){return ee===null?Se:1}let F=i;function Zn(M,L){return t.getContext(M,L)}let Ct,Pt,de,Wt,Be,Ge,T,y,k,ne,Q,he,fe,Z,J,ue,Ae,I,Y,ie,le,ge,_e;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ye,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",ve,!1),F===null){let L="webgl2";if(F=Zn(L,M),F===null)throw Zn(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ke()}catch(M){throw t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Fe("WebGLRenderer: "+M.message),M}function ke(){Ct=new my(F),Ct.init(),le=new KM(F,Ct),Pt=new sy(F,Ct,e,le),de=new ZM(F,Ct),Pt.reversedDepthBuffer&&u&&de.buffers.depth.setReversed(!0),U=F.createFramebuffer(),V=F.createFramebuffer(),X=F.createFramebuffer(),Wt=new _y(F),Be=new UM,Ge=new JM(F,Ct,de,Be,Pt,le,Wt),T=new py(P),y=new xx(F),ge=new ny(F,y),k=new gy(F,y,Wt,ge),ne=new yy(F,k,y,ge,Wt),I=new vy(F,Pt,Ge),J=new ry(Be),Q=new DM(P,T,Ct,Pt,ge,J),he=new tS(P,Be),fe=new OM,Z=new GM(Ct),Ae=new ty(P,T,de,ne,p,l),ue=new YM(P,ne,Pt),_e=new nS(F,Wt,Pt,de),Y=new iy(F,Ct,Wt),ie=new xy(F,Ct,Wt),Wt.programs=Q.programs,P.capabilities=Pt,P.extensions=Ct,P.properties=Be,P.renderLists=fe,P.shadowMap=ue,P.state=de,P.info=Wt}x!==An&&(D=new Sy(x,t.width,t.height,o,s,r));let se=new rd(P,F);this.xr=se,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let M=Ct.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Ct.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(M){M===void 0||M===Se||(Se=M,this.setSize(Re,Ue,!1))},this.getSize=function(M){return M.set(Re,Ue)},this.setSize=function(M,L,W=!0){if(se.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=M,Ue=L,t.width=Math.floor(M*Se),t.height=Math.floor(L*Se),W===!0&&(t.style.width=M+"px",t.style.height=L+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,M,L)},this.getDrawingBufferSize=function(M){return M.set(Re*Se,Ue*Se).floor()},this.setDrawingBufferSize=function(M,L,W){Re=M,Ue=L,Se=W,t.width=Math.floor(M*W),t.height=Math.floor(L*W),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,M,L)},this.setEffects=function(M){if(x===An){Fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let L=0;L<M.length;L++)if(M[L].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(we)},this.getViewport=function(M){return M.copy(Oe)},this.setViewport=function(M,L,W,z){M.isVector4?Oe.set(M.x,M.y,M.z,M.w):Oe.set(M,L,W,z),de.viewport(we.copy(Oe).multiplyScalar(Yn()).round())},this.getScissor=function(M){return M.copy(dt)},this.setScissor=function(M,L,W,z){M.isVector4?dt.set(M.x,M.y,M.z,M.w):dt.set(M,L,W,z),de.scissor(Te.copy(dt).multiplyScalar(Yn()).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(M){de.setScissorTest(At=M)},this.setOpaqueSort=function(M){Xe=M},this.setTransparentSort=function(M){kt=M},this.getClearColor=function(M){return M.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(M=!0,L=!0,W=!0){let z=0;if(M){let H=!1;if(ee!==null){let pe=ee.texture.format;H=d.has(pe)}if(H){let pe=ee.texture.type,Ce=g.has(pe),me=Ae.getClearColor(),be=Ae.getClearAlpha(),De=me.r,Ve=me.g,nt=me.b;Ce?(S[0]=De,S[1]=Ve,S[2]=nt,S[3]=be,F.clearBufferuiv(F.COLOR,0,S)):(C[0]=De,C[1]=Ve,C[2]=nt,C[3]=be,F.clearBufferiv(F.COLOR,0,C))}else z|=F.COLOR_BUFFER_BIT}L&&(z|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&F.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),B=M},this.dispose=function(){t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),D!==null&&D.dispose(),Ae.dispose(),fe.dispose(),Z.dispose(),Ge.dispose(),Be.dispose(),T.dispose(),ne.dispose(),k.dispose(),ge.dispose(),_e.dispose(),Q.dispose(),se.dispose(),se.removeEventListener("sessionstart",Sf),se.removeEventListener("sessionend",bf),Hs.stop()};function Ye(M){M.preventDefault(),zu("WebGLRenderer: Context Lost."),O=!0}function Le(){zu("WebGLRenderer: Context Restored."),O=!1;let M=Wt.autoReset,L=ue.enabled,W=ue.autoUpdate,z=ue.needsUpdate,H=ue.type;ke(),Wt.autoReset=M,ue.enabled=L,ue.autoUpdate=W,ue.needsUpdate=z,ue.type=H}function ve(M){Fe("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Je(M){let L=M.target;L.removeEventListener("dispose",Je),zt(L)}function zt(M){ii(M),Be.remove(M)}function ii(M){let L=Be.get(M).programs;L!==void 0&&(L.forEach(function(W){Q.releaseProgram(W)}),(M.isShaderMaterial||M.isNodeMaterial)&&Q.releaseShaderCache(M))}this.renderBufferDirect=function(M,L,W,z,H,pe){L===null&&(L=Dn);let Ce=H.isMesh&&H.matrixWorld.determinantAffine()<0,me=g0(M,L,W,z,H);de.setMaterial(z,Ce);let be=W.index,De=1;if(z.wireframe===!0){if(be=k.getWireframeAttribute(W),be===void 0)return;De=2}let Ve=W.drawRange,nt=W.attributes.position,Ie=Ve.start*De,je=(Ve.start+Ve.count)*De;pe!==null&&(Ie=Math.max(Ie,pe.start*De),je=Math.min(je,(pe.start+pe.count)*De)),be!==null?(Ie=Math.max(Ie,0),je=Math.min(je,be.count)):nt!=null&&(Ie=Math.max(Ie,0),je=Math.min(je,nt.count));let Nt=je-Ie;if(Nt<0||Nt===1/0)return;ge.setup(H,z,me,W,be);let vt,_t=Y;if(be!==null&&(vt=y.get(be),_t=ie,_t.setIndex(vt)),H.isMesh)z.wireframe===!0?(de.setLineWidth(z.wireframeLinewidth*Yn()),_t.setMode(F.LINES)):_t.setMode(F.TRIANGLES);else if(H.isLine){let an=z.linewidth;an===void 0&&(an=1),de.setLineWidth(an*Yn()),H.isLineSegments?_t.setMode(F.LINES):H.isLineLoop?_t.setMode(F.LINE_LOOP):_t.setMode(F.LINE_STRIP)}else H.isPoints?_t.setMode(F.POINTS):H.isSprite&&_t.setMode(F.TRIANGLES);if(H.isBatchedMesh)if(Ct.get("WEBGL_multi_draw"))_t.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let an=H._multiDrawStarts,Pe=H._multiDrawCounts,fn=H._multiDrawCount,lt=be?y.get(be).bytesPerElement:1,Gs=Be.get(z).currentProgram.getUniforms();for(let on=0;on<fn;on++)Gs.setValue(F,"_gl_DrawID",on),_t.render(an[on]/lt,Pe[on])}else if(H.isInstancedMesh)_t.renderInstances(Ie,Nt,H.count);else if(W.isInstancedBufferGeometry){let an=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Pe=Math.min(W.instanceCount,an);_t.renderInstances(Ie,Nt,Pe)}else _t.render(Ie,Nt)};function Mf(M,L,W,z){B!==null&&M.isNodeMaterial&&B.setObject(z,M),Lt===!0&&J.setState(M,W,!1),M.transparent===!0&&M.side===Tn&&M.forceSinglePass===!1?(M.side=_n,M.needsUpdate=!0,Na(M,L,z),M.side=ui,M.needsUpdate=!0,Na(M,L,z),M.side=Tn):Na(M,L,z)}this.compile=function(M,L,W=null){W===null&&(W=M),B!==null&&B.renderStart(M,L,W),b=Z.get(W),b.init(L),E.push(b),W.traverseVisible(function(H){H.isLight&&H.layers.test(L.layers)&&(b.pushLight(H),H.castShadow&&b.pushShadow(H))}),M!==W&&M.traverseVisible(function(H){H.isLight&&H.layers.test(L.layers)&&(b.pushLight(H),H.castShadow&&b.pushShadow(H))}),b.setupLights(),B!==null&&B.updateLights(b.state.lightsArray),$n=this.localClippingEnabled,Lt=J.init(this.clippingPlanes,$n),Lt===!0&&J.setGlobalState(this.clippingPlanes,L),B!==null&&ue.render(b.state.shadowsArray,W,L);let z=new Set;return M.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let pe=H.material;if(pe)if(Array.isArray(pe))for(let Ce=0;Ce<pe.length;Ce++){let me=pe[Ce];Mf(me,W,L,H),z.add(me)}else Mf(pe,W,L,H),z.add(pe)}),b=E.pop(),B!==null&&B.renderEnd(),z},this.compileAsync=function(M,L,W=null){let z=this.compile(M,L,W);return new Promise(H=>{function pe(){if(z.forEach(function(Ce){let be=Be.get(Ce).currentProgram;(be===void 0||be.isReady())&&z.delete(Ce)}),z.size===0){H(M);return}setTimeout(pe,10)}Ct.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Fh=null;function p0(M){Fh&&Fh(M)}function Sf(){Hs.stop()}function bf(){Hs.start()}let Hs=new gm;Hs.setAnimationLoop(p0),typeof self<"u"&&Hs.setContext(self),this.setAnimationLoop=function(M){Fh=M,se.setAnimationLoop(M),M===null?Hs.stop():Hs.start()},se.addEventListener("sessionstart",Sf),se.addEventListener("sessionend",bf),this.render=function(M,L){if(L!==void 0&&L.isCamera!==!0){Fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;B!==null&&B.renderStart(M,L);let W=se.enabled===!0&&se.isPresenting===!0,z=D!==null&&(ee===null||W)&&D.begin(P,ee);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(L),L=se.getCamera()),M.isScene===!0&&M.onBeforeRender(P,M,L,ee),b=Z.get(M,E.length),b.init(L),b.state.textureUnits=Ge.getTextureUnits(),E.push(b),Rt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?tn.setFromArrayCamera(L):tt.setFromProjectionMatrix(Rt,Kn,L.reversedDepth),$n=this.localClippingEnabled,Lt=J.init(this.clippingPlanes,$n),R=fe.get(M,_.length),R.init(),_.push(R),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let Ce=P.xr.getDepthSensingMesh();Ce!==null&&Oh(Ce,L,-1/0,P.sortObjects)}Oh(M,L,0,P.sortObjects),R.finish(),B!==null&&B.updateLights(b.state.lightsArray),P.sortObjects===!0&&R.sort(Xe,kt),qn=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,qn&&Ae.addToRenderList(R,M),this.info.autoReset===!0&&this.info.reset(),Lt===!0&&J.beginShadows();let H=b.state.shadowsArray;if(ue.render(H,M,L),Lt===!0&&J.endShadows(),(z&&D.hasRenderPass())===!1){let Ce=R.opaque,me=R.transmissive;if(b.setupLights(),L.isArrayCamera){let be=L.cameras;if(me.length>0)for(let De=0,Ve=be.length;De<Ve;De++){let nt=be[De];Ef(Ce,me,M,nt)}qn&&Ae.render(M);for(let De=0,Ve=be.length;De<Ve;De++){let nt=be[De];wf(R,M,nt,nt.viewport)}}else me.length>0&&Ef(Ce,me,M,L),qn&&Ae.render(M),wf(R,M,L)}ee!==null&&$===0&&(Ge.updateMultisampleRenderTarget(ee),Ge.updateRenderTargetMipmap(ee)),z&&D.end(P),M.isScene===!0&&M.onAfterRender(P,M,L),ge.resetDefaultState(),q=-1,te=null,E.pop(),E.length>0?(b=E[E.length-1],Ge.setTextureUnits(b.state.textureUnits),Lt===!0&&J.setGlobalState(P.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?R=_[_.length-1]:R=null,B!==null&&B.renderEnd()};function Oh(M,L,W,z){if(M.visible===!1)return;if(M.layers.test(L.layers)){if(M.isGroup)W=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(L);else if(M.isLight)b.pushLight(M),M.castShadow&&b.pushShadow(M);else if(M.isSprite){let Ce=L.isArrayCamera?tn:tt;if(!M.frustumCulled||M.intersectsFrustum(Ce)){z&&nn.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Rt);let me=ne.update(M),be=M.material;be.visible&&R.push(M,me,be,W,nn.z,null,L)}}else if(M.isMesh||M.isLine||M.isPoints){let Ce=L.isArrayCamera?tn:tt;if(!M.frustumCulled||M.intersectsFrustum(Ce)){let me=ne.update(M),be=M.material;if(z&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),nn.copy(M.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),nn.copy(me.boundingSphere.center)),nn.applyMatrix4(M.matrixWorld).applyMatrix4(Rt)),Array.isArray(be)){let De=me.groups;for(let Ve=0,nt=De.length;Ve<nt;Ve++){let Ie=De[Ve],je=be[Ie.materialIndex];je&&je.visible&&R.push(M,me,je,W,nn.z,Ie,L)}}else be.visible&&R.push(M,me,be,W,nn.z,null,L)}}}let pe=M.children;for(let Ce=0,me=pe.length;Ce<me;Ce++)Oh(pe[Ce],L,W,z)}function wf(M,L,W,z){let{opaque:H,transmissive:pe,transparent:Ce}=M;b.setupLightsView(W),Lt===!0&&J.setGlobalState(P.clippingPlanes,W),z&&de.viewport(we.copy(z)),H.length>0&&$o(H,L,W),pe.length>0&&$o(pe,L,W),Ce.length>0&&$o(Ce,L,W),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function Ef(M,L,W,z){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[z.id]===void 0){let Ie=Ct.has("EXT_color_buffer_half_float")||Ct.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[z.id]=new gn(1,1,{generateMipmaps:!0,type:Ie?fi:An,minFilter:ss,samples:Math.max(4,Pt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}let pe=b.state.transmissionRenderTarget[z.id],Ce=z.viewport||we;pe.setSize(Ce.z*P.transmissionResolutionScale,Ce.w*P.transmissionResolutionScale);let me=P.getRenderTarget(),be=P.getActiveCubeFace(),De=P.getActiveMipmapLevel();P.setRenderTarget(pe),P.getClearColor(j),Me=P.getClearAlpha(),Me<1&&P.setClearColor(16777215,.5),P.clear(),qn&&Ae.render(W);let Ve=P.toneMapping;P.toneMapping=Ui;let nt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),b.setupLightsView(z),Lt===!0&&J.setGlobalState(P.clippingPlanes,z),$o(M,W,z),Ge.updateMultisampleRenderTarget(pe),Ge.updateRenderTargetMipmap(pe),Ct.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let je=0,Nt=L.length;je<Nt;je++){let vt=L[je],{object:_t,geometry:an,material:Pe,group:fn}=vt;if(Pe.side===Tn&&_t.layers.test(z.layers)){let lt=Pe.side;Pe.side=_n,Pe.needsUpdate=!0,Tf(_t,W,z,an,Pe,fn),Pe.side=lt,Pe.needsUpdate=!0,Ie=!0}}Ie===!0&&(Ge.updateMultisampleRenderTarget(pe),Ge.updateRenderTargetMipmap(pe))}P.setRenderTarget(me,be,De),P.setClearColor(j,Me),nt!==void 0&&(z.viewport=nt),P.toneMapping=Ve}function $o(M,L,W){let z=L.isScene===!0?L.overrideMaterial:null;for(let H=0,pe=M.length;H<pe;H++){let Ce=M[H],{object:me,geometry:be,group:De}=Ce,Ve=Ce.material;Ve.allowOverride===!0&&z!==null&&(Ve=z),me.layers.test(W.layers)&&Tf(me,L,W,be,Ve,De)}}function Tf(M,L,W,z,H,pe){B!==null&&H.isNodeMaterial&&B.setObject(M,H),M.onBeforeRender(P,L,W,z,H,pe),M.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),H.onBeforeRender(P,L,W,z,M,pe),H.transparent===!0&&H.side===Tn&&H.forceSinglePass===!1?(H.side=_n,H.needsUpdate=!0,P.renderBufferDirect(W,L,z,H,M,pe),H.side=ui,H.needsUpdate=!0,P.renderBufferDirect(W,L,z,H,M,pe),H.side=Tn):P.renderBufferDirect(W,L,z,H,M,pe),M.onAfterRender(P,L,W,z,H,pe)}function Af(M){let L=0;for(let W of M)W.texture!==null&&L++;return L}function Na(M,L,W){L.isScene!==!0&&(L=Dn);let z=Be.get(M),H=b.state.lights,pe=b.state.shadowsArray,Ce=H.state.version,me=Q.getParameters(M,H.state,pe,L,W,b.state.lightProbeGridArray),be=Q.getProgramCacheKey(me),De=z.programs;z.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?L.environment:null,z.fog=L.fog;let Ve=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;z.envMap=T.get(M.envMap||z.environment,Ve),z.envMapRotation=z.environment!==null&&M.envMap===null?L.environmentRotation:M.envMapRotation,De===void 0&&(M.addEventListener("dispose",Je),De=new Map,z.programs=De,z.programVariants=new Map);let nt=De.get(be);if(nt!==void 0){if(z.currentProgram===nt&&z.lightsStateVersion===Ce)return Cf(M,me),nt}else me.uniforms=Q.getUniforms(M),B!==null&&M.isNodeMaterial&&B.build(M,W,me),M.onBeforeCompile(me,P),nt=Q.acquireProgram(me,be),De.set(be,nt),z.uniforms=me.uniforms;let Ie=z.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ie.clippingPlanes=J.uniform),Cf(M,me),z.needsLights=_0(M),z.lightsStateVersion=Ce,z.needsLights&&(Ie.ambientLightColor.value=H.state.ambient,Ie.sunLights.value=H.state.sun,Ie.sunLightShadows.value=H.state.sunShadow,Ie.directionalLights.value=H.state.directional,Ie.directionalLightShadows.value=H.state.directionalShadow,Ie.spotLights.value=H.state.spot,Ie.spotLightShadows.value=H.state.spotShadow,Ie.rectAreaLights.value=H.state.rectArea,Ie.ltc_1.value=H.state.rectAreaLTC1,Ie.ltc_2.value=H.state.rectAreaLTC2,Ie.pointLights.value=H.state.point,Ie.pointLightShadows.value=H.state.pointShadow,Ie.hemisphereLights.value=H.state.hemi,Ie.sunShadowMatrix.value=H.state.sunShadowMatrix,Ie.sunShadowCascade.value=H.state.sunShadowCascade,Ie.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ie.spotLightMatrix.value=H.state.spotLightMatrix,Ie.spotLightMap.value=H.state.spotLightMap,Ie.pointShadowMatrix.value=H.state.pointShadowMatrix),z.numLightProbeGrids=Af(b.state.lightProbeGridArray),z.currentProgram=nt,z.uniformsList=null,nt}function m0(M,L,W,z,H){let pe=Be.get(M),Ce=pe.currentProgram.id+","+z+","+H,me=pe.programVariants.get(Ce);return me===void 0?(me=Na(M,L,W),pe.programVariants.set(Ce,me)):(pe.currentProgram=me,pe.uniformsList=null,pe.outputColorSpace=z,pe.toneMapping=H),me}function Rf(M){if(M.uniformsList===null){let L=M.currentProgram.getUniforms();M.uniformsList=Jr.seqWithValue(L.seq,M.uniforms)}return M.uniformsList}function Cf(M,L){let W=Be.get(M);W.outputColorSpace=L.outputColorSpace,W.batching=L.batching,W.batchingColor=L.batchingColor,W.instancing=L.instancing,W.instancingColor=L.instancingColor,W.instancingMorph=L.instancingMorph,W.skinning=L.skinning,W.morphTargets=L.morphTargets,W.morphNormals=L.morphNormals,W.morphColors=L.morphColors,W.morphTargetsCount=L.morphTargetsCount,W.numClippingPlanes=L.numClippingPlanes,W.numIntersection=L.numClipIntersection,W.vertexAlphas=L.vertexAlphas,W.vertexTangents=L.vertexTangents,W.toneMapping=L.toneMapping}function g0(M,L,W,z,H){L.isScene!==!0&&(L=Dn),Ge.resetTextureUnits();let pe=L.fog,Ce=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?L.environment:null,me=ee===null?P.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:it.workingColorSpace,be=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,De=T.get(z.envMap||Ce,be),Ve=z.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,nt=!!W.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ie=!!W.morphAttributes.position,je=!!W.morphAttributes.normal,Nt=!!W.morphAttributes.color,vt=Ui;z.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(vt=P.toneMapping);let _t=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,an=_t!==void 0?_t.length:0,Pe=Be.get(z),fn=b.state.lights;if(Lt===!0&&($n===!0||M!==te)){let bt=M===te&&z.id===q;J.setState(z,M,bt)}let lt=!1,Gs=!1;z.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==fn.state.version||H.isBatchedMesh&&Pe.batching===!1||!H.isBatchedMesh&&Pe.batching===!0||H.isBatchedMesh&&Pe.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Pe.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Pe.instancing===!1||!H.isInstancedMesh&&Pe.instancing===!0||H.isSkinnedMesh&&Pe.skinning===!1||!H.isSkinnedMesh&&Pe.skinning===!0||H.isInstancedMesh&&Pe.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Pe.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Pe.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Pe.instancingMorph===!1&&H.morphTexture!==null||Pe.envMap!==De||z.fog===!0&&Pe.fog!==pe||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==J.numPlanes||Pe.numIntersection!==J.numIntersection)||Pe.vertexAlphas!==Ve||Pe.vertexTangents!==nt||Pe.morphTargets!==Ie||Pe.morphNormals!==je||Pe.morphColors!==Nt||Pe.morphTargetsCount!==an||Pe.numLightProbeGrids!==Af(b.state.lightProbeGridArray)?lt=!0:(Pe.outputColorSpace!==me||Pe.toneMapping!==vt)&&(Gs=!0):(lt=!0,Pe.__version=z.version);let on=Pe.currentProgram;(lt===!0||Gs===!0)&&(on=Gs===!0?m0(z,L,H,me,vt):Na(z,L,H),B&&z.isNodeMaterial&&B.onUpdateProgram(z,on,Pe));let qo=!1,vs=!1,Ws=!1,at=on.getUniforms(),Qt=Pe.uniforms;if(de.useProgram(on.program)&&(qo=!0,vs=!0,Ws=!0),z.id!==q&&(q=z.id,vs=!0),qo||te!==M){de.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),at.setValue(F,"projectionMatrix",M.projectionMatrix),at.setValue(F,"viewMatrix",M.matrixWorldInverse);let Xt=at.map.cameraPosition;Xt!==void 0&&Xt.setValue(F,ni.setFromMatrixPosition(M.matrixWorld)),Pt.logarithmicDepthBuffer&&at.setValue(F,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&at.setValue(F,"isOrthographic",M.isOrthographicCamera===!0),te!==M&&(te=M,vs=!0,Ws=!0)}if(Pe.needsLights&&(fn.state.sunShadowMap.length>0&&at.setValue(F,"sunShadowMap",fn.state.sunShadowMap,Ge),fn.state.directionalShadowMap.length>0&&at.setValue(F,"directionalShadowMap",fn.state.directionalShadowMap,Ge),fn.state.spotShadowMap.length>0&&at.setValue(F,"spotShadowMap",fn.state.spotShadowMap,Ge),fn.state.pointShadowMap.length>0&&at.setValue(F,"pointShadowMap",fn.state.pointShadowMap,Ge)),H.isSkinnedMesh){at.setOptional(F,H,"bindMatrix"),at.setOptional(F,H,"bindMatrixInverse");let bt=H.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),at.setValue(F,"boneTexture",bt.boneTexture,Ge))}H.isBatchedMesh&&(at.setOptional(F,H,"batchingTexture"),at.setValue(F,"batchingTexture",H._matricesTexture,Ge),at.setOptional(F,H,"batchingIdTexture"),at.setValue(F,"batchingIdTexture",H._indirectTexture,Ge),at.setOptional(F,H,"batchingColorTexture"),H._colorsTexture!==null&&at.setValue(F,"batchingColorTexture",H._colorsTexture,Ge));let si=W.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&I.update(H,W,on),(vs||Pe.receiveShadow!==H.receiveShadow)&&(Pe.receiveShadow=H.receiveShadow,at.setValue(F,"receiveShadow",H.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&L.environment!==null&&(Qt.envMapIntensity.value=L.environmentIntensity),Qt.dfgLUT!==void 0&&(Qt.dfgLUT.value=sS()),vs){if(at.setValue(F,"toneMappingExposure",P.toneMappingExposure),Pe.needsLights&&x0(Qt,Ws),pe&&z.fog===!0&&he.refreshFogUniforms(Qt,pe),he.refreshMaterialUniforms(Qt,z,Se,Ue,b.state.transmissionRenderTarget[M.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){let bt=w,Xt=0;for(let Ai of b.state.lightProbeGridArray)Ai.texture!==null&&(bt.textures[Xt]=Ai.texture,bt.min[Xt]=Ai.boundingBox.min,bt.max[Xt]=Ai.boundingBox.max,bt.resolution[Xt]=Ai.resolution,bt.intensity[Xt]=Ai.intensity,Xt++);for(let Ai in bt)bt[Ai].length=Xt;Qt.probesSH.value=bt.textures,Qt.probesMin.value=bt.min,Qt.probesMax.value=bt.max,Qt.probesResolution.value=bt.resolution,Qt.probesIntensity.value=bt.intensity}Jr.upload(F,Rf(Pe),Qt,Ge)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Jr.upload(F,Rf(Pe),Qt,Ge),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&at.setValue(F,"center",H.center),at.setValue(F,"modelViewMatrix",H.modelViewMatrix),at.setValue(F,"normalMatrix",H.normalMatrix),at.setValue(F,"modelMatrix",H.matrixWorld),z.uniformsGroups!==void 0){let bt=z.uniformsGroups;for(let Xt=0,Ai=bt.length;Xt<Ai;Xt++){let If=bt[Xt];_e.update(If,on),_e.bind(If,on)}}return on}function x0(M,L){M.ambientLightColor.needsUpdate=L,M.sunLights.needsUpdate=L,M.sunLightShadows.needsUpdate=L,M.directionalLights.needsUpdate=L,M.directionalLightShadows.needsUpdate=L,M.pointLights.needsUpdate=L,M.pointLightShadows.needsUpdate=L,M.spotLights.needsUpdate=L,M.spotLightShadows.needsUpdate=L,M.rectAreaLights.needsUpdate=L,M.hemisphereLights.needsUpdate=L}function _0(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(M,L,W){let z=Be.get(M);z.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Be.get(M.texture).__webglTexture=L,Be.get(M.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:W,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,L){let W=Be.get(M);W.__webglFramebuffer=L,W.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(M,L=0,W=0){ee=M,K=L,$=W;let z=null,H=!1,pe=!1;if(M){let me=Be.get(M);if(me.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(F.FRAMEBUFFER,me.__webglFramebuffer),we.copy(M.viewport),Te.copy(M.scissor),Qe=M.scissorTest,de.viewport(we),de.scissor(Te),de.setScissorTest(Qe),q=-1;return}else if(me.__webglFramebuffer===void 0)Ge.setupRenderTarget(M);else if(me.__hasExternalTextures)Ge.rebindTextures(M,Be.get(M.texture).__webglTexture,Be.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Ve=M.depthTexture;if(me.__boundDepthTexture!==Ve){if(Ve!==null&&Be.has(Ve)&&(M.width!==Ve.image.width||M.height!==Ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(M)}}let be=M.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(pe=!0);let De=Be.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(De[L])?z=De[L][W]:z=De[L],H=!0):M.samples>0&&Ge.useMultisampledRTT(M)===!1?z=Be.get(M).__webglMultisampledFramebuffer:Array.isArray(De)?z=De[W]:z=De,we.copy(M.viewport),Te.copy(M.scissor),Qe=M.scissorTest}else we.copy(Oe).multiplyScalar(Se).round(),Te.copy(dt).multiplyScalar(Se).round(),Qe=At;if(W!==0&&(z=U),de.bindFramebuffer(F.FRAMEBUFFER,z)&&de.drawBuffers(M,z),de.viewport(we),de.scissor(Te),de.setScissorTest(Qe),H){let me=Be.get(M.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+L,me.__webglTexture,W)}else if(pe){let me=L;for(let be=0;be<M.textures.length;be++){let De=Be.get(M.textures[be]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+be,De.__webglTexture,W,me)}}else if(M!==null&&W!==0){let me=Be.get(M.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,me.__webglTexture,W)}q=-1};function Pf(M){let L=Be.get(M);return(L.__readFormat!==M.format||L.__readType!==M.type)&&(L.__readFormat=M.format,L.__readType=M.type,L.__formatReadable=Pt.textureFormatReadable(M.format),L.__typeReadable=Pt.textureTypeReadable(M.type)),L}this.readRenderTargetPixels=function(M,L,W,z,H,pe,Ce,me=0){if(!(M&&M.isWebGLRenderTarget)){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Be.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ce!==void 0&&(be=be[Ce]),Array.isArray(be)&&(be=be[0]),be){let De=de.getBoundFramebuffer(F.READ_FRAMEBUFFER);de.bindFramebuffer(F.READ_FRAMEBUFFER,be);try{let Ve=M.textures[me],nt=Ve.format,Ie=Ve.type;M.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+me);let je=Pf(Ve);if(je.__formatReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(je.__typeReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=M.width-z&&W>=0&&W<=M.height-H&&F.readPixels(L,W,z,H,le.convert(nt),le.convert(Ie),pe)}finally{de.bindFramebuffer(F.READ_FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(M,L,W,z,H,pe,Ce,me=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Be.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ce!==void 0&&(be=be[Ce]),Array.isArray(be)&&(be=be[0]),be)if(L>=0&&L<=M.width-z&&W>=0&&W<=M.height-H){let De=de.getBoundFramebuffer(F.READ_FRAMEBUFFER);de.bindFramebuffer(F.READ_FRAMEBUFFER,be);let Ve=M.textures[me],nt=Ve.format,Ie=Ve.type;M.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+me);let je=Pf(Ve);if(je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Nt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Nt),F.bufferData(F.PIXEL_PACK_BUFFER,pe.byteLength,F.STREAM_READ),F.readPixels(L,W,z,H,le.convert(nt),le.convert(Ie),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),de.bindFramebuffer(F.READ_FRAMEBUFFER,De);let vt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Hp(F,vt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Nt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,pe),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Nt),F.deleteSync(vt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,L=null,W=0){let z=Math.pow(2,-W),H=Math.floor(M.image.width*z),pe=Math.floor(M.image.height*z),Ce=L!==null?L.x:0,me=L!==null?L.y:0;Ge.setTexture2D(M,0),de.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,W,0,0,Ce,me,H,pe),de.unbindTexture()},this.copyTextureToTexture=function(M,L,W=null,z=null,H=0,pe=0){let Ce,me,be,De,Ve,nt,Ie,je,Nt,vt=M.isCompressedTexture?M.mipmaps[pe]:M.image;if(W!==null)Ce=W.max.x-W.min.x,me=W.max.y-W.min.y,be=W.isBox3?W.max.z-W.min.z:1,De=W.min.x,Ve=W.min.y,nt=W.isBox3?W.min.z:0;else{let at=Math.pow(2,-H);Ce=Math.floor(M.width*at),me=Math.floor(M.height*at),M.isDataArrayTexture?be=vt.depth:M.isData3DTexture?be=Math.floor(vt.depth*at):be=1,De=0,Ve=0,nt=0}z!==null?(Ie=z.x,je=z.y,Nt=z.z):(Ie=0,je=0,Nt=0);let _t=le.convert(L.format),an=le.convert(L.type),Pe;L.isData3DTexture?(Ge.setTexture3D(L,0),Pe=F.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Ge.setTexture2DArray(L,0),Pe=F.TEXTURE_2D_ARRAY):(Ge.setTexture2D(L,0),Pe=F.TEXTURE_2D),de.activeTexture(F.TEXTURE0),de.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,L.flipY),de.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),de.pixelStorei(F.UNPACK_ALIGNMENT,L.unpackAlignment);let fn=de.getParameter(F.UNPACK_ROW_LENGTH),lt=de.getParameter(F.UNPACK_IMAGE_HEIGHT),Gs=de.getParameter(F.UNPACK_SKIP_PIXELS),on=de.getParameter(F.UNPACK_SKIP_ROWS),qo=de.getParameter(F.UNPACK_SKIP_IMAGES);de.pixelStorei(F.UNPACK_ROW_LENGTH,vt.width),de.pixelStorei(F.UNPACK_IMAGE_HEIGHT,vt.height),de.pixelStorei(F.UNPACK_SKIP_PIXELS,De),de.pixelStorei(F.UNPACK_SKIP_ROWS,Ve),de.pixelStorei(F.UNPACK_SKIP_IMAGES,nt);let vs=M.isDataArrayTexture||M.isData3DTexture,Ws=L.isDataArrayTexture||L.isData3DTexture;if(M.isDepthTexture){let at=Be.get(M),Qt=Be.get(L),si=Be.get(at.__renderTarget),bt=Be.get(Qt.__renderTarget);de.bindFramebuffer(F.READ_FRAMEBUFFER,si.__webglFramebuffer),de.bindFramebuffer(F.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Xt=0;Xt<be;Xt++)vs&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Be.get(M).__webglTexture,H,nt+Xt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Be.get(L).__webglTexture,pe,Nt+Xt)),F.blitFramebuffer(De,Ve,De+Ce,Ve+me,Ie,je,Ie+Ce,je+me,F.DEPTH_BUFFER_BIT,F.NEAREST);de.bindFramebuffer(F.READ_FRAMEBUFFER,null),de.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(H!==0||M.isRenderTargetTexture||Be.has(M)){let at=Be.get(M),Qt=Be.get(L);de.bindFramebuffer(F.READ_FRAMEBUFFER,V),de.bindFramebuffer(F.DRAW_FRAMEBUFFER,X);for(let si=0;si<be;si++)vs?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,at.__webglTexture,H,nt+si):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,at.__webglTexture,H),Ws?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Qt.__webglTexture,pe,Nt+si):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Qt.__webglTexture,pe),H!==0?F.blitFramebuffer(De,Ve,De+Ce,Ve+me,Ie,je,Ie+Ce,je+me,F.COLOR_BUFFER_BIT,F.NEAREST):Ws?F.copyTexSubImage3D(Pe,pe,Ie,je,Nt+si,De,Ve,Ce,me):F.copyTexSubImage2D(Pe,pe,Ie,je,De,Ve,Ce,me);de.bindFramebuffer(F.READ_FRAMEBUFFER,null),de.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ws?M.isDataTexture||M.isData3DTexture?F.texSubImage3D(Pe,pe,Ie,je,Nt,Ce,me,be,_t,an,vt.data):L.isCompressedArrayTexture?F.compressedTexSubImage3D(Pe,pe,Ie,je,Nt,vt.width,vt.height,be,_t,vt.data):F.texSubImage3D(Pe,pe,Ie,je,Nt,Ce,me,be,_t,an,vt):M.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,pe,Ie,je,Ce,me,_t,an,vt.data):M.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,pe,Ie,je,vt.width,vt.height,_t,vt.data):F.texSubImage2D(F.TEXTURE_2D,pe,Ie,je,Ce,me,_t,an,vt);de.pixelStorei(F.UNPACK_ROW_LENGTH,fn),de.pixelStorei(F.UNPACK_IMAGE_HEIGHT,lt),de.pixelStorei(F.UNPACK_SKIP_PIXELS,Gs),de.pixelStorei(F.UNPACK_SKIP_ROWS,on),de.pixelStorei(F.UNPACK_SKIP_IMAGES,qo),pe===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&F.generateMipmap(Pe),de.unbindTexture()},this.initRenderTarget=function(M){Be.get(M).__webglFramebuffer===void 0&&Ge.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Ge.setTextureCube(M,0):M.isData3DTexture?Ge.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Ge.setTexture2DArray(M,0):Ge.setTexture2D(M,0),de.unbindTexture()},this.resetState=function(){K=0,$=0,ee=null,de.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}});function Wc(n,e){let t=e.grain,i={grainFreq:{value:t?new N(t[0],t[1],t[2]):new N},grainHow:{value:t?new N(t[3],t[4],t[5]):new N},glow:{value:new $e(0)}};n.userData.own=i,n.onBeforeCompile=s=>{Object.assign(s.uniforms,dn,i),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vAt;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vAt=position*vec3(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz),length(modelMatrix[2].xyz));`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vAt; uniform vec3 grainFreq,grainHow,glow,printBack,printLine; uniform float print,every;uniform vec2 turn;uniform vec3 roomTop,roomSide,roomFloor;${t?rS:""}`).replace("void main() {",aS+`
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
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>t?"grain":"plain"}function rs(n,{map:e,occ:t}={}){if(n.alpha!==void 0&&n.alpha<1){let s=new Wr({color:gi(...n.colour),transparent:!0,opacity:n.alpha,depthWrite:!1,roughness:.15});return s.userData={finish:n,clear:!0,own:null},Wc(s,n),_o(s)}let i=new Wr({color:gi(...n.colour),metalness:n.metal,roughness:1-n.smooth,vertexColors:!!t});return e&&(i.map=e.albedo,i.normalMap=e.normal,i.normalScale.setScalar(n.bump)),n.glow&&i.emissive.setRGB(...n.glow.map(s=>s),ci),i.userData.finish=n,Wc(i,n),_o(i)}function _o(n){return ad.add(n),n.clippingPlanes=ea?ld:Hc,n.clipShadows=!0,n.side=ea&&!n.userData.clear&&!n.userData.ghost?Tn:ui,n.addEventListener("dispose",()=>ad.delete(n)),n}function $c(n){if(n!==ea){ea=n;for(let e of ad)e.clippingPlanes=n?ld:Hc,!e.userData.clear&&!e.userData.ghost&&(e.side=n?Tn:ui),e.needsUpdate=!0}}function Rm(n){if(n.userData.asGhost)return n.userData.asGhost;let e=new hn({transparent:!0,depthWrite:!1,clipping:!0,uniforms:{colour:{value:n.color.clone()},glow:{value:new $e(0)},solid:{value:0},fade:{value:1},...dn},vertexShader:`varying vec3 vN,vV;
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
}`});return e.userData={ghost:!0,own:e.uniforms},n.userData.asGhost=e,_o(e)}function qc(n,e,t){let i=e==="ghost"?Rm(n):n;if(!t)return i;if(i.userData.asLit)return i.userData.asLit;let s=i.clone();return i.userData.ghost?(s.uniforms={...Nc.clone({colour:i.uniforms.colour,glow:i.uniforms.glow,solid:i.uniforms.solid,fade:i.uniforms.fade}),...dn},s.uniforms.colour.value.lerp(Gc,.6),s.uniforms.glow.value.copy(od),s.userData={ghost:!0,own:s.uniforms}):i.userData.clear?(s.color.copy(Am(i)),s.userData={clear:!0,finish:i.userData.finish},Wc(s,i.userData.finish)):(s.userData={finish:i.userData.finish},s.color.copy(Am(i)),Wc(s,i.userData.finish),s.userData.own.glow.value.copy(od)),i.userData.asLit=s,_o(s)}function Cm(n,e,t){if(n.userData.asTint)return n.userData.asTint;let i=n.userData.finish,s=n.userData.clear?rs(i):rs(i,{map:n.map&&{albedo:n.map,normal:n.normalMap}});return s.color.lerp(Gc,e),s.userData.own.glow.value.copy(od).multiplyScalar(t),n.userData.asTint=s}function Pm(n){let e=Rm(n).clone();return e.uniforms={colour:{value:n.color.clone()},glow:{value:new $e(0)},solid:{value:1},fade:{value:1},...dn},e.userData={ghost:!0,own:e.uniforms},_o(e)}function Im(n){let e={colour:{value:gi(...n.colour)},lit:{value:0},every:{value:n.every},phase:{value:0}},t=(i,s)=>{let r=new hn({transparent:!0,depthWrite:!1,depthFunc:s?Lr:ws,uniforms:{...e,strength:{value:i}},vertexShader:"uniform float every;varying float vA;varying vec3 vN,vV;void main(){vec4 p=modelViewMatrix*vec4(position,1.);vN=normalize(mat3(viewMatrix)*mat3(modelMatrix)*normal);vV=-p.xyz;vA=uv.y/max(every,.001);gl_Position=projectionMatrix*p;}",fragmentShader:`uniform vec3 colour;uniform float lit,phase,strength;varying float vA;varying vec3 vN,vV;void main(){
float p=fract(vA-phase),blur=clamp(fwidth(vA)*2.,0.,1.);float pulse=smoothstep(.42,.94,p)*(1.-smoothstep(.95,1.,p));pulse=mix(pulse,.3,blur);
float facing=clamp(dot(normalize(vN),normalize(vV)),0.,1.);vec3 c=mix(colour,vec3(1.),pulse*pulse*.55)*(.75+pulse*1.5);
gl_FragColor=vec4(c,(.26+.74*pulse)*(.35+.65*facing)*lit*strength);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});return r.userData.ghost=!0,r};return{u:e,behind:t(n.hidden,!0),seen:t(1,!1)}}var gi,Qr,dn,as,ea,Hc,ld,ad,Gc,od,rS,aS,vo,Am,Xc,Is=Vt(()=>{Cn();gi=(n,e,t)=>new $e().setRGB(n,e,t,$t),Qr=n=>new $e(n),dn={print:{value:0},printBack:{value:Qr(1192783)},printLine:{value:Qr(9425128)},every:{value:9},turn:{value:new We(1,0)},roomTop:{value:gi(.52,.56,.62).multiplyScalar(.62)},roomSide:{value:gi(.44,.47,.52).multiplyScalar(.5)},roomFloor:{value:gi(.34,.35,.38).multiplyScalar(.42)}},as=new On(new N(0,0,1),0),ea=!1,Hc=[],ld=[as],ad=new Set,Gc=gi(.2,.85,1),od=gi(.1,.72,.78),rS=`
vec3 naHash(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx)*2.-1.;}
vec4 naNoise(vec3 x){vec3 i=floor(x),w=fract(x);vec3 u=w*w*w*(w*(w*6.-15.)+10.),du=30.*w*w*(w*(w-2.)+1.);
vec3 ga=naHash(i),gb=naHash(i+vec3(1,0,0)),gc=naHash(i+vec3(0,1,0)),gd=naHash(i+vec3(1,1,0)),ge=naHash(i+vec3(0,0,1)),gf=naHash(i+vec3(1,0,1)),gg=naHash(i+vec3(0,1,1)),gh=naHash(i+vec3(1));
float va=dot(ga,w),vb=dot(gb,w-vec3(1,0,0)),vc=dot(gc,w-vec3(0,1,0)),vd=dot(gd,w-vec3(1,1,0)),ve=dot(ge,w-vec3(0,0,1)),vf=dot(gf,w-vec3(1,0,1)),vg=dot(gg,w-vec3(0,1,1)),vh=dot(gh,w-1.);
float v=mix(mix(mix(va,vb,u.x),mix(vc,vd,u.x),u.y),mix(mix(ve,vf,u.x),mix(vg,vh,u.x),u.y),u.z);
vec3 d=mix(mix(mix(ga,gb,u.x),mix(gc,gd,u.x),u.y),mix(mix(ge,gf,u.x),mix(gg,gh,u.x),u.y),u.z)+du*vec3(mix(mix(vb-va,vd-vc,u.y),mix(vf-ve,vh-vg,u.y),u.z),mix(mix(vc-va,vd-vb,u.x),mix(vg-ve,vh-vf,u.x),u.z),mix(mix(ve-va,vf-vb,u.x),mix(vg-vc,vh-vd,u.x),u.y));
return vec4(v*.75+.5,d*.75);}`,aS=`
float naSm(float t){t=clamp(t,0.,1.);return t*t*(3.-2.*t);}
vec3 naBox(vec3 d,vec3 at,float w,float h,float power,vec3 tint,float blur){vec3 n=normalize(at);float f=dot(d,n);if(f<=.02)return vec3(0.);vec3 r=normalize(cross(abs(n.y)>.95?vec3(0,0,1):vec3(0,1,0),n)),t=cross(n,r);float x=abs(dot(d,r)/f),y=abs(dot(d,t)/f),soft=.05+blur*1.1;
return tint*power*(1.-naSm((x-w+soft*.5)/soft))*(1.-naSm((y-h+soft*.5)/soft))*(w/(w+blur*.75))*(h/(h+blur*.75));}
vec3 naRoom(vec3 d,float blur){float up=d.y*.5+.5,e=.12+blur*.35;vec3 c=mix(vec3(.055,.058,.065),vec3(.2,.22,.25),clamp((up-.5+e)/(2.*e),0.,1.));c=mix(c,vec3(.3,.32,.35),mix(.5-e,.5+e,naSm(up))*.4);
vec3 warm=vec3(1.,.97,.93),cool=vec3(.9,.96,1.);return c+naBox(d,vec3(-.75,.75,-.75),.5,.36,4.6,warm,blur)+naBox(d,vec3(.05,1.,.15),1.,.24,3.4,cool,blur)+naBox(d,vec3(1.,.12,-.35),.13,.7,3.4,cool,blur)+naBox(d,vec3(-.85,.18,.7),.1,.65,3.8,cool,blur);}
void naLight(vec3 n,vec3 v,vec3 albedo,float metal,float rough,inout ReflectedLight l){
vec3 r=inverseTransformDirection(reflect(-v,n),viewMatrix);r=vec3(-r.x*turn.x-r.z*turn.y,r.y,-r.x*turn.y+r.z*turn.x);
float k=rough*rough,fr=pow(1.-clamp(dot(n,v),0.,1.),4.),graze=clamp(1.-rough+.04+.96*metal,0.,1.);
l.indirectSpecular=naRoom(r,clamp(rough*(1.7-.7*rough),0.,1.))*mix(mix(vec3(.04),albedo,metal),vec3(graze),fr)/(k*k+1.);
float y=inverseTransformDirection(n,viewMatrix).y,up=max(y,0.),dn=max(-y,0.);l.indirectDiffuse=(roomSide*(1.-up-dn)+roomTop*up+roomFloor*dn)*albedo*.96*(1.-metal);}`;qe.tonemapping_pars_fragment=qe.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`vec3 naCurve(vec3 x){return (x*(.2*x+.0696)+.00544)/(x*(.2*x+.29)+.0816)-.0666667;}
vec3 CustomToneMapping(vec3 color){color*=toneMappingExposure;vec3 c=.244161*log(5.555556*max(color,0.)+.047996)/2.302585+.386036;c=(c-.4135884)*1.08+.4135884;c=max((pow(vec3(10.),(c-.386036)/.244161)-.047996)/5.555556,0.);
float l=dot(c,vec3(.2126729,.7151522,.072175));c=max(l+(c-l)*1.04,0.);vec3 w=1./naCurve(vec3(5.3));return clamp(naCurve(c*w)*w,0.,1.);}`);vo=()=>ea,Am=n=>n.color?n.color.clone().lerp(Gc,.6):Gc;Xc=class{constructor(e){this.renderer=e;let t=this.scene=new zr,i=Math.PI;this.key=new Js(gi(1,.965,.91),1.9*i),this.fill=new Js(gi(.8,.88,1),.42*i),this.rim=new Js(gi(.86,.94,1),.95*i),this.key.castShadow=!0,this.key.shadow.intensity=.85,this.key.shadow.mapSize.set(2048,2048),this.key.shadow.radius=3,t.add(this.key,this.key.target,this.fill,this.fill.target,this.rim,this.rim.target);let s=new ts(2,2);this.size={value:new We(1,1)},this.back=new Ft(s,new hn({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{...dn,size:this.size,a:{value:Qr(3819350)},b:{value:Qr(1185566)},c:{value:Qr(1514789)}},vertexShader:"varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`varying vec2 vU;uniform vec2 size;uniform vec3 a,b,c,printBack,printLine;uniform float print;
float lines(vec2 p,float every){vec2 d=abs(fract(p/every+.5)-.5)*every,aa=max(fwidth(p),1e-4);vec2 l=clamp((.5+aa*.5-d)/aa,0.,1.);return max(l.x,l.y);}
void main(){vec2 q=(vU-vec2(.5,.56))*vec2(1.05,1.25);float d=smoothstep(0.,.78,length(q));vec3 s=mix(a,b,d);s=mix(s,c,.6*smoothstep(.42,0.,vU.y));
vec2 px=(vU-.5)*size;vec3 p=printBack*(1.15-.45*d);p=mix(p,printLine,lines(px,20.)*.1+lines(px,100.)*.2);vec3 col=mix(s,p,print);
float n=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));gl_FragColor=vec4(max(col+(n-.5)*.0022,0.),1.);
#include <colorspace_fragment>
}`})),this.back.frustumCulled=!1,this.back.renderOrder=-1e3,this.foot={value:new mt},this.floor=new Ft(new ts(2,2).rotateX(-i/2),new hn({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{...dn,foot:this.foot,colour:{value:Qr(3358283)}},vertexShader:"varying vec2 vP;varying vec3 vW;void main(){vP=position.xz;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec2 vP;varying vec3 vW;uniform vec4 foot;uniform vec3 colour;uniform float print;void main(){vec3 v=normalize(isOrthographic?vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):cameraPosition-vW);
float a=(1.-smoothstep(.25,1.,length(vP)))*smoothstep(.03,.3,v.y)*(1.-print);if(a<.002)discard;vec2 q=abs(vW.xz-foot.xy)-foot.zw;float away=length(max(q,0.))/max(1e-4,.35*(foot.z+foot.w));
gl_FragColor=vec4(colour*(1.-.5*exp(-away*away*3.)),a*.92);
#include <colorspace_fragment>
}`})),this.floor.renderOrder=-900,this.shade=new Ft(new ts(2,2).rotateX(-i/2),new ja({opacity:.6,depthWrite:!1,toneMapped:!1})),this.shade.receiveShadow=!0,this.shade.renderOrder=-899,t.add(this.back,this.floor,this.shade),this.normals=new Qa({clippingPlanes:Hc,side:Tn}),this.target=new gn(4,4,{depthTexture:new hi(4,4,Rn)}),this.edgeU={...dn,normals:{value:this.target.texture},depth:{value:this.target.depthTexture},near:{value:.1},far:{value:10},flat:{value:0},px:{value:1},ratio:{value:1}},this.edges=new Ft(s,new hn({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:this.edgeU,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D normals,depth;uniform vec3 printLine;uniform float near,far,flat_,px,ratio,print;
float eye(ivec2 p){p=clamp(p,ivec2(0),textureSize(depth,0)-1);float r=texelFetch(depth,p,0).r;return flat_>.5?mix(near,far,r):near*far/(far-r*(far-near));}
vec4 nrm(ivec2 p){return texelFetch(normals,clamp(p,ivec2(0),textureSize(normals,0)-1),0);}
float turn(vec4 a,vec4 b){if(a.a<.5&&b.a<.5)return 0.;if(a.a<.5||b.a<.5)return 1.;return 1.-dot(normalize(a.xyz*2.-1.),normalize(b.xyz*2.-1.));}
void main(){ivec2 p=ivec2(gl_FragCoord.xy);int o=max(1,int(ratio*.75+.5));float d=eye(p),l=eye(p-ivec2(o,0)),r=eye(p+ivec2(o,0)),u=eye(p+ivec2(0,o)),f=eye(p-ivec2(0,o));
float t=max(turn(nrm(p),nrm(p+ivec2(o,0))),turn(nrm(p),nrm(p+ivec2(0,o))));float nr=min(d,min(min(l,r),min(u,f)));float w=(flat_>.5?1.:nr)*px;
float bend=max(abs(l+r-2.*d),abs(u+f-2.*d))/(w*float(o));float a=max(smoothstep(.12,.4,t),smoothstep(4.,9.,bend));gl_FragColor=vec4(printLine*1.15,a*.85*print);
#include <colorspace_fragment>
}`})),this.edgeU.flat_=this.edgeU.flat,this.edges.frustumCulled=!1,this.over=new zr,this.over.add(this.edges)}update(e,t,i,s){let r=e*Math.PI/180,a=(S,C,w)=>{let R=Math.cos(r),b=Math.sin(r);return new N(-(S*R+w*b),C,-S*b+w*R)},o=t.at,l=Math.max(.02,t.half.length()),c=42*Math.PI/180,h=36*Math.PI/180,f=a(Math.sin(h)*Math.cos(c),-Math.sin(c),Math.cos(h)*Math.cos(c)),u=Math.min(l*1.25,i*.75+l*.3),m=u<l*1.2?this.look:o;this.key.target.position.copy(m),this.key.position.copy(m).addScaledVector(f,-(l*3+u));let p=this.key.shadow.camera;p.left=p.bottom=-u,p.right=p.top=u,p.near=.001,p.far=l*6+u*2,p.updateProjectionMatrix(),this.key.shadow.normalBias=u*.0012,this.key.shadow.bias=-4e-4,this.fill.target.position.copy(o),this.fill.position.copy(o).add(a(.85,.2,-.5)),this.rim.target.position.copy(o),this.rim.position.copy(o).add(a(.5,.55,.75)),dn.turn.value.set(Math.cos(r),Math.sin(r));let x=s||t,d=Math.max(.02,x.half.length()),g=Math.max(d*3.2,i*.9);this.floor.position.set(x.at.x,x.at.y-x.half.y-d*.004,x.at.z),this.floor.scale.set(g,1,g),this.shade.position.copy(this.floor.position),this.shade.scale.copy(this.floor.scale),this.foot.value.set(x.at.x,x.at.z,x.half.x*.92,x.half.z*.92)}look=new N;showFloor(e){this.floor.visible=this.shade.visible=e}render(e,t,i,s){let r=this.renderer,a=e.position.y-this.floor.position.y,o=e.getWorldDirection(new N);if(this.size.value.set(t,i),this.shade.material.opacity=.6*Gu.smoothstep(-o.y,.03,.3)*(1-dn.print.value)*(a>0?1:0),dn.every.value=Math.max(7,i*r.getPixelRatio()/95),r.render(this.scene,e),dn.print.value<=0)return;let l=r.getPixelRatio(),c=Math.round(t*l),h=Math.round(i*l);(this.target.width!==c||this.target.height!==h)&&this.target.setSize(c,h),this.normals.clippingPlanes=ea?ld:Hc;let f=[this.back.visible,this.floor.visible,this.shade.visible];this.back.visible=this.floor.visible=this.shade.visible=!1,this.scene.overrideMaterial=this.normals,e.layers.set(0),r.setRenderTarget(this.target),r.setClearColor(0,0),r.clear(),r.render(this.scene,e),r.setRenderTarget(null),this.scene.overrideMaterial=null,e.layers.enableAll(),[this.back.visible,this.floor.visible,this.shade.visible]=f;let u=this.edgeU,m=e.isOrthographicCamera;u.near.value=e.near,u.far.value=e.far,u.flat.value=m?1:0,u.ratio.value=l,u.px.value=m?(e.top-e.bottom)/h:2/e.projectionMatrix.elements[5]/h;let p=r.autoClear;r.autoClear=!1,r.render(this.over,e),r.autoClear=p}}});function ta(n,e,t,i,s,r){s=Math.max(1,s|0),r=Math.max(1,r|0);let a=n*s/t,o=e*r/i,l=Math.floor(a),c=Math.floor(o),h=a-l,f=o-c;h=h*h*(3-2*h),f=f*f*(3-2*f);let u=l%s,m=(u+1)%s,p=c%r,x=(p+1)%r,d=Yc(u,p),g=Yc(u,x),S=d+(Yc(m,p)-d)*h,C=g+(Yc(m,x)-g)*h;return S+(C-S)*f}function Mo(n){if(cd.has(n))return cd.get(n);let[e,t,i,s]=uS[n]||[256,1024,.6,hS(n)],r=new Float32Array(e*t),a=new Float32Array(e*t).fill(1);s(e,t,r,a);let o=new Uint8Array(e*t*4),l=new Uint8Array(e*t*4);yo(e,t,(f,u,m)=>{let p=Math.min(255,Math.max(0,Math.round(a[m]*255))),x=r[u*e+(f+1)%e]-r[u*e+(f+e-1)%e],d=r[(u+1)%t*e+f]-r[(u+t-1)%t*e+f],g=Math.hypot(x,d,1),S=m*4;o[S]=o[S+1]=o[S+2]=p,o[S+3]=l[S+3]=255,l[S]=(-x/g*.5+.5)*255,l[S+1]=(-d/g*.5+.5)*255,l[S+2]=(1/g*.5+.5)*255});let c=(f,u)=>{let m=new Hr(f,e,t);return m.wrapS=m.wrapT=Nr,m.minFilter=ss,m.magFilter=sn,m.generateMipmaps=!0,m.anisotropy=4,m.colorSpace=u,m.needsUpdate=!0,m},h={albedo:c(o,$t),normal:c(l,mi),tile:i};return cd.set(n,h),h}var oS,Yc,yo,hd,lS,cS,hS,uS,cd,ud=Vt(()=>{Cn();oS={0:" ### #   ##  ### # ###  ##   # ### ",1:"  #   ##    #    #    #    #   ### ",2:" ### #   #    #   #   #   #   #####",3:"####     #    # ###     #    ##### ",4:"   #   ##  # # #  # #####   #    # ",5:"######    ####     #    ##   # ### ",6:" ### #    #    #### #   ##   # ### ",7:"#####    #   #   #   #    #    #   ",8:" ### #   ##   # ### #   ##   # ### ",9:" ### #   ##   # ####    #    # ### ",A:" ### #   ##   #######   ##   ##   #",B:"#### #   ##   ##### #   ##   ##### ",C:" #####    #    #    #    #     ####",E:"######    #    #### #    #    #####",I:" ###   #    #    #    #    #   ### ",L:"#    #    #    #    #    #    #####",M:"#   ### ### # ## # ##   ##   ##   #",N:"#   ###  ## # ##  ###   ##   ##   #",O:" ### #   ##   ##   ##   ##   # ### ",P:"#### #   ##   ##### #    #    #    ",R:"#### #   ##   ##### # #  #  # #   #",S:" #####    #     ###     #    ##### ",T:"#####  #    #    #    #    #    #  ",U:"#   ##   ##   ##   ##   ##   # ### ",V:"#   ##   ##   ##   ##   # # #   #  ",X:"#   ##   # # #   #   # # #   ##   #",D:"#### #   ##   ##   ##   ##   ##### ",F:"######    #    #### #    #    #    ",G:" #####    #    #  ###   ##   # ### ",H:"#   ##   ##   #######   ##   ##   #",J:"  ###   #    #    #    # #  #  ##  ",K:"#   ##  # # #  ##   # #  #  # #   #",Q:" ### #   ##   ##   ## # ##  #  ## #",W:"#   ##   ##   ## # ## # ### ###   #",Y:"#   ##   # # #   #    #    #    #  ",Z:"#####    #   #   #   #   #    #####","/":"    #    #   #   #   #   #    #    ","-":"               #####               ",".":"                          ##   ##  "},Yc=(n,e)=>{let t=Math.imul(n,374761393)+Math.imul(e,668265263)>>>0;return t=Math.imul(t^t>>>13,1274126177)>>>0,((t^t>>>16)&16777215)/16777215};yo=(n,e,t)=>{for(let i=0;i<e;i++)for(let s=0;s<n;s++)t(s,i,i*n+s)},hd=(n,e)=>(t,i,s,r)=>yo(t,i,(a,o,l)=>{s[l]=ta(a,o,t,i,t/2,5)*n*1.6+ta(a,o,t,i,t/4,i/4)*.25,r[l]=e+(1-e)*(.6+.4*ta(a,o,t,i,8,30))}),lS=(n,e,t,i)=>yo(n,e,(s,r,a)=>{let o=ta(s,r,n,e,n/2,e/2);t[a]=ta(s,r,n,e,n,e)*.5+o*.4,i[a]=.82+.18*o}),cS=n=>(e,t,i,s)=>yo(e,t,(r,a,o)=>{let l=(r/e+a/t)*n,c=2*(l-Math.floor(l))-1,h=Math.sqrt(Math.max(0,1-c*c)),f=ta(r,a,e,t,e/2,15);i[o]=h*3+f*.2,s[o]=.5+.5*h**.6-f*.06}),hS=n=>(e,t,i,s)=>{hd(.3,.88)(e,t,i,s);let r=new Float32Array(e*t),a=2,o=6*a,l=Math.max(0,Math.trunc((t-n.length*o)/2));for(let c of[.5,0]){let h=Math.round(c*e)-7*a/2;[...n.toUpperCase()].forEach((f,u)=>{let m=oS[f];if(m){for(let p=0;p<7;p++)for(let x=0;x<5;x++)if(m[p*5+x]!==" ")for(let d=0;d<a;d++)for(let g=0;g<a;g++)r[(l+u*o+x*a+d)%t*e+((h+p*a+g)%e+e)%e]=1}})}yo(e,t,(c,h,f)=>{let u=0;for(let p=-1;p<2;p++)for(let x=-1;x<2;x++)u+=r[(h+p+t)%t*e+(c+x+e)%e];let m=u/9;i[f]+=m*2.2,s[f]+=(1-s[f])*m*.8})},uS={Plastic:[128,512,.25,hd(.35,.9)],Xlpe:[128,512,.25,hd(.2,.95)],Semicon:[128,512,.15,lS],StrandedConductor:[128,256,.12,cS(14)]},cd=new Map});async function Lm(){return re=await(await fetch("data/words.json")).json(),re.cable=Object.fromEntries(re.cables.map(n=>[n.spec.Id,n])),re.item=Object.fromEntries(re.equipment.map(n=>[n.Id,n])),re.entry=Object.fromEntries(re.entries.map(n=>[n.Id,n])),re.fault=Object.fromEntries(re.faults.map(n=>[n.Id,n])),re.order=re.groups.flatMap(n=>n.Ids),re}function na(n){return Zc.has(n)||Zc.set(n,dS(n).catch(e=>{throw Zc.delete(n),e})),Zc.get(n)}async function dS(n){let e=await fetch(`data/${n}.bin`);if(!e.ok)throw new Error(`${n}: ${e.status}`);let t=await e.arrayBuffer(),i=new Uint8Array(t);i[0]===31&&i[1]===139&&(t=await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());let s=new DataView(t).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,s))),a=4+s,o=r.meshes.map(c=>{let h=c.v,f=new Float32Array(h*3),u=new Int8Array(h*3),m=new Uint16Array(t,a+c.p,h*3),p=new Int8Array(t,a+c.n,h*3);for(let d=0;d<3;d++)for(let g=0;g<h;g++)f[g*3+d]=c.lo[d]+c.size[d]*m[d*h+g]/65535,u[g*3+d]=p[d*h+g];let x=new En;if(x.setAttribute("position",new mn(f,3)),x.setAttribute("normal",new mn(u,3,!0)),c.t>=0){let d=new Float32Array(t,a+c.t,h*2),g=new Float32Array(h*2);for(let S=0;S<h;S++)g[S*2]=d[S],g[S*2+1]=d[h+S];x.setAttribute("uv",new mn(g,2))}return x.setIndex(new mn(c.w?new Uint32Array(t,a+c.x,c.i):new Uint16Array(t,a+c.x,c.i),1)),x.userData.kept=!0,x}),l=r.mats.map((c,h)=>c.flow?null:rs(c,{map:c.map?Mo(c.map):null}));return{...r,geo:o,mats:l}}function nr(n,[e,t,i]){let s=new Ft(n.geo[e],n.mats[t]);return i&&(s.matrixAutoUpdate=!1,s.matrix.set(i[0],i[3],i[6],i[9],i[1],i[4],i[7],i[10],i[2],i[5],i[8],i[11],0,0,0,1)),s.castShadow=s.receiveShadow=!s.material?.userData.clear,s}var re,Zc,Vn,ki,Nm,ia,Hn=Vt(()=>{Cn();Is();ud();Zc=new Map;Vn=n=>new N(...n),ki=([n,e])=>({at:Vn(n),half:Vn(e).multiplyScalar(.5)}),Nm=n=>({at:n.getCenter(new N),half:n.getSize(new N).multiplyScalar(.5)}),ia={get:n=>{try{return localStorage.getItem(n)||""}catch{return""}},set:(n,e)=>{try{localStorage.setItem(n,e)}catch{}}}});function A(n,e,...t){let[i,...s]=n.split("."),r=document.createElement(i||"div");s.length&&(r.className=s.join(" ")),i==="button"&&(r.type="button");for(let[a,o]of Object.entries(e||{}))o==null||o===!1||(a.startsWith("on")?r[a]=o:a==="style"?r.style.cssText=o:a==="html"?r.innerHTML=o:r.setAttribute(a,o===!0?"":o));return r.append(...t.flat(9).filter(a=>a!=null&&a!==!1)),r}function ut(n,...e){let t=[...n.querySelectorAll("[data-scroll]")].map(r=>[r.dataset.scroll,r.scrollTop]),i=n.contains(document.activeElement)?document.activeElement.dataset.k:null,s=n.scrollTop;n.replaceChildren(...e.flat(9).filter(r=>r));for(let[r,a]of t){let o=n.querySelector(`[data-scroll="${r}"]`);o&&(o.scrollTop=a)}n.scrollTop=s,i&&n.querySelector(`[data-k="${CSS.escape(i)}"]`)?.focus({preventScroll:!0})}function Ke(n,e=""){let t=Um[n]||Um.Cable,[i,s]=Array.isArray(t)?t:[t],r=document.createElementNS("http://www.w3.org/2000/svg","svg");return r.setAttribute("viewBox","0 0 24 24"),r.setAttribute("class","icon "+e),r.setAttribute("aria-hidden","true"),r.innerHTML=`<path d="${i}"/>${s?`<path class="solid" d="${s}"/>`:""}`,r}function ir(n,...e){let t=ae("right"),i=t.dataset.id===n;t.dataset.id=n,ut(t,A("div.scroll.guide",{"data-scroll":"sheet",tabindex:-1},...e)),i||(t.firstChild.scrollTop=0)}var ae,rt,jn,Jc,dd,fd,Dm,Um,sa,os,ra,Kc,Pn,ls,jc,Qc,eh,yt,th,zi,nh,So,pd,xi,md,Vi=Vt(()=>{Hn();ae=n=>document.getElementById(n);rt=(...n)=>n.map(e=>"M"+e.reduce((t,i,s)=>t+(s?s%2?" ":"L":"")+i,"")).join(""),jn=(n,e,t)=>`M${n-t} ${e}a${t} ${t} 0 1 0 ${t*2} 0a${t} ${t} 0 1 0 ${-t*2} 0`,Jc=rt([12,3,20,7.5,20,16.5,12,21,4,16.5,4,7.5,12,3],[4,7.5,12,12,20,7.5],[12,12,12,21]),dd=jn(10.5,10.5,6.5)+rt([15.4,15.4,20.5,20.5]),fd="M"+Array.from({length:10},(n,e)=>{let t=(-90+e*36)*Math.PI/180,i=e%2?4:9;return`${(12+i*Math.cos(t)).toFixed(2)} ${(12.6+i*Math.sin(t)).toFixed(2)}`}).join("L")+"Z",Dm="M2.5 12C6.5 3.6 17.5 3.6 21.5 12C17.5 20.4 6.5 20.4 2.5 12Z"+jn(12,12,2.8),Um={zoomIn:dd+rt([7.5,10.5,13.5,10.5],[10.5,7.5,10.5,13.5]),zoomOut:dd+rt([7.5,10.5,13.5,10.5]),search:dd,fit:rt([4,9,4,4,9,4],[15,4,20,4,20,9],[20,15,20,20,15,20],[9,20,4,20,4,15],[9,9,15,9,15,15,9,15,9,9]),reset:"M6.25 7.68A7.5 7.5 0 1 1 6.5 17.6"+rt([5.5,3.2,6.2,7.8,10.8,7.4]),corner:Jc,front:[Jc,"M4 7.5L12 12V21L4 16.5Z"],side:[Jc,"M20 7.5L12 12V21L20 16.5Z"],top:[Jc,"M12 3L20 7.5L12 12L4 7.5Z"],persp:rt([3,4,20,8,20,16,3,20,3,4],[9,5.4,9,18.6],[15,6.8,15,17.2],[3,12,20,12]),ortho:rt([4,4,20,4,20,20,4,20,4,4],[9.3,4,9.3,20],[14.6,4,14.6,20],[4,9.3,20,9.3],[4,14.6,20,14.6]),labels:[rt([10,5,21,5,21,12,10,12,10,5],[10,8.5,4,18.5],[13,8.5,18,8.5]),jn(4,19,2)],measure:rt([2.5,8,21.5,8,21.5,16,2.5,16,2.5,8],[6.3,8,6.3,11.5],[10.1,8,10.1,13],[13.9,8,13.9,11.5],[17.7,8,17.7,13]),explode:rt([9.5,9.5,14.5,9.5,14.5,14.5,9.5,14.5,9.5,9.5],[7,7,3,3],[3,6.5,3,3,6.5,3],[17,7,21,3],[17.5,3,21,3,21,6.5],[7,17,3,21],[3,17.5,3,21,6.5,21],[17,17,21,21],[17.5,21,21,21,21,17.5]),blueprint:rt([3,5,21,5,21,19,3,19,3,5],[3,9.7,21,9.7],[3,14.3,21,14.3],[9,5,9,19],[15,5,15,19]),expand:rt([14,4,20,4,20,10],[20,4,13.5,10.5],[10,20,4,20,4,14],[4,20,10.5,13.5]),shrink:rt([20,10,14,10,14,4],[14,10,20.5,3.5],[4,14,10,14,10,20],[10,14,3.5,20.5]),tools:[rt([4,7,20,7],[4,12,20,12],[4,17,20,17]),jn(9,7,2.4)+jn(15,12,2.4)+jn(8,17,2.4)],clear:rt([6,6,18,18],[18,6,6,18]),open:rt([6,9,12,15,18,9]),shut:rt([9,6,15,12,9,18]),back:rt([15,6,9,12,15,18]),star:fd,starOn:[fd,fd],clock:jn(12,12,8.5)+rt([12,7,12,12,15.5,14]),Substation:jn(9,12,5.2)+jn(15,12,5.2)+rt([1,12,3.8,12],[20.2,12,23,12]),Cable:[jn(16,12,5.2)+rt([16,6.8,3,6.8,3,17.2,16,17.2]),jn(16,12,2.2)],Pole:rt([12,3,12,21],[5,7,19,7],[6,4.5,6,7],[18,4.5,18,7],[12,11,7.5,7],[12,11,16.5,7]),Joint:rt([2,12,7,12],[17,12,22,12],[7,8,17,8,17,16,7,16,7,8],[12,16,12,21]),Service:rt([3,11.5,12,4,21,11.5],[5.5,10,5.5,20,18.5,20,18.5,10],[10,20,10,14,14,14,14,20]),CutOut:rt([6.5,8,17.5,8,17.5,16,6.5,16,6.5,8],[2,12,22,12]),Board:rt([4,4,20,4,20,20,4,20,4,4],[8,8,8,11],[12,8,12,11],[16,8,16,11],[8,14,8,17],[12,14,12,17],[16,14,16,17]),Earth:rt([12,3,12,12],[5,12,19,12],[7.5,16,16.5,16],[10,20,14,20]),Guide:rt([12,6,9,4.5,3,4.5,3,18.5,9,18.5,12,20,15,18.5,21,18.5,21,4.5,15,4.5,12,6],[12,6,12,20]),isolate:[rt([4,8,4,4,8,4],[16,4,20,4,20,8],[20,16,20,20,16,20],[8,20,4,20,4,16]),jn(12,12,3.6)],ghost:rt([9,3.5,20.5,3.5,20.5,15],[3.5,9,15,9,15,20.5,3.5,20.5,3.5,9],[9,3.5,9,6],[18,15,20.5,15],[9,12,9,15,12,15]),eye:Dm,hidden:Dm+rt([4.5,20,19.5,4]),play:[rt([7,4,19,12,7,20,7,4]),"M7 4L19 12L7 20Z"],pause:rt([8,5,8,19],[16,5,16,19])};sa={"@learn":["Learning mode","star"],"@tour":["The supply journey in 3D","Service"],"@earthing":["Earthing lab","Earth"],"@faults":["Fault lab","tools"],"@compare":["Compare cables","Cable"],"@electricity":["How electricity works","Guide"]},os=n=>sa[n]?.[0]??(re.cable[n]?.spec??re.item[n]).Short,ra=n=>re.groups.find(e=>e.Ids.includes(n)),Kc=n=>sa[n]?.[1]??ra(n)?.Kind??"Cable",Pn=n=>!n||n.length>1&&n[1]===n[1].toUpperCase()&&/\S/.test(n[1])&&n[1]!==n[1].toLowerCase()?n:n[0].toLowerCase()+n.slice(1),ls=(n,e=1)=>(+n.toFixed(e)).toString(),jc=n=>"#"+(n>>>0).toString(16).padStart(6,"0").slice(-6),Qc=n=>`rgb(${n.map(e=>Math.round(Math.min(1,e)*255)).join(",")})`,eh=n=>n.map(e=>A("a.feature",{href:yt(e)},Ke(Kc(e)),A("span",{},os(e)),Ke("shut","end"))),yt=n=>"#/"+n.replace("@",""),th=(n,e,t,i="")=>A("div.chips"+i,{role:"group"},n.map((s,r)=>A("button.chip"+(r===e?".on":""),{"aria-pressed":r===e,"data-k":"c"+s,onclick:()=>t(r)},s))),zi=(n,e,t="")=>A("div.card"+t,{},n&&A("h3",{},n),A("p",{},e)),nh=(n,e)=>[A("h3.sec",{},n),A("ul",{},e.map(t=>A("li",{},t)))],So=(n,e,t,i,s)=>A("div.pick"+(i?".on":""),{},A("button",{"aria-expanded":i,"data-k":"p"+e,onclick:s},n&&A("b.mark",{},n),A("span",{},e),Ke(i?"open":"shut","end")),i&&t&&A("p",{},t)),pd=n=>A("span.stars",{role:"img","aria-label":`${n} of 3 stars`},[0,1,2].map(e=>Ke(e<n?"starOn":"star",e<n?"gold":""))),xi=(n,e,t,i,s)=>ut(ae("head"),A("h1",{},n),e&&A("div.tabs",{role:"group","aria-label":n},e.map((r,a)=>A("button.chip"+(a===t?".on":""),{"aria-pressed":a===t,"data-k":"tab"+a,onclick:()=>i(a)},r))),A("button.close",{"data-k":"close",onclick:s},Ke("clear"),"Close"));md=n=>({all:()=>ia.get(n).split(",").filter(e=>e&&re.entry[e]),put:e=>ia.set(n,e.join(","))})});var xd,ih,Fm,gd,fS,Om,Ls,sh=Vt(()=>{Cn();Hn();Is();xd=n=>Math.min(1,Math.max(0,n)),ih=n=>(n=xd(n),n*n*(3-2*n)),Fm=n=>new bn(...n),gd=new N,fS=new bn,Om=new xn,Ls=class n{static async make(e){return new n(e,await na("kit-"+e))}constructor(e,t){this.id=e,this.root=new qt,this.steps=t.steps,this.count=t.steps.length,this.apart=-1,this.lit=null,this.opened=!1,this.unit=ki(t.unit),this.frame=ki(t.frame),this.foot=t.foot,this.parts=t.parts.map(s=>{let r=new qt,a=s.draw.map(o=>nr(t,o));a.length&&r.add(...a);for(let o of a)o.userData.base=o.material;return s.scale&&r.scale.set(...s.scale),this.root.add(r),{...s,g:r,meshes:a,home:Vn(s.home),away:s.away&&Vn(s.away),exit:Vn(s.exit||[0,0,0]),rot:s.rot?Fm(s.rot):new bn,swing:s.swing&&Fm(s.swing),delay:s.delay||0,spin:(s.spin||0)*Math.PI/180,look:"shown",pos:new N,axis:s.exit?Vn(s.exit).normalize():new N(0,0,1),bulk:Math.cbrt(s.box[1][0]*s.box[1][1]*s.box[1][2])}});let i=new Map;this.parts.forEach((s,r)=>{s.meshes.length&&(i.has(s.group)?i.get(s.group).n++:i.set(s.group,{i:r,n:1}))}),this.leaders=[...i.values()].sort((s,r)=>(this.parts[s.i].step||99)-(this.parts[r.i].step||99)).map((s,r)=>({...s,number:r+1})),this.setApart(0)}groupCount(e){return this.parts.filter(t=>t.group===e).length}setApart(e){if(e=Math.min(this.count,Math.max(0,e)),e!==this.apart){this.apart=e;for(let t of this.parts)this.place(t);this.show(),this.root.updateMatrixWorld(!0)}}place(e){let t=e.step?xd((xd(this.apart-(e.step-1))-e.delay)/Math.max(.05,1-e.delay)):0;if(e.pos.copy(e.home),e.parent>=0){let r=this.parts[e.parent];e.pos.add(r.pos).sub(r.home)}let i=r=>fS.setFromAxisAngle(e.axis,r).multiply(e.rot),s=e.exit.lengthSq()>0;if(e.g.quaternion.copy(e.rot),e.motion==="Near")e.pos.addScaledVector(e.exit,ih(t)),e.g.quaternion.copy(i(e.spin*t));else if(e.motion==="Swing")e.g.quaternion.slerpQuaternions(e.rot,e.swing,ih(t));else if(e.motion==="Tray"&&t>0)if(s&&t<.35){let r=ih(t/.35);e.pos.addScaledVector(e.exit,r),e.g.quaternion.copy(i(e.spin*r))}else{let r=s?(t-.35)/.65:t;e.pos.add(e.exit).lerp(e.away,ih(r)),e.g.quaternion.copy(i(e.spin))}e.g.position.copy(e.pos)}visible(e){return e.look!=="hidden"&&!this.cutAway(e)&&(this.opened||vo()||Math.round(this.apart)>=e.from)}cutAway(e){if(!vo()||!e.meshes.length)return!1;let t=this.bounds(e),i=as.normal,s=t.getSize(gd).multiplyScalar(.5),r=Math.abs(s.x*i.x)+Math.abs(s.y*i.y)+Math.abs(s.z*i.z);return as.distanceToPoint(t.getCenter(gd))+r<0}bounds(e,t=new xn){t.makeEmpty();for(let i of e.meshes)i.geometry.boundingBox||i.geometry.computeBoundingBox(),t.union(Om.copy(i.geometry.boundingBox).applyMatrix4(i.matrixWorld));return t}boundsOf(e){let t=new xn;for(let i of this.parts)i.group===e&&i.meshes.length&&t.union(this.bounds(i));return t}boundsNow(){let e=new xn;for(let t of this.parts)t.look!=="hidden"&&t.meshes.length&&e.union(this.bounds(t));return e}show(){for(let e of this.parts)for(let t of e.meshes)t.visible=e.look!=="hidden",t.material=qc(t.userData.base,e.look,this.lit!==null&&e.group===this.lit),t.layers.set(t.material.userData.ghost||t.material.userData.clear?1:0),t.castShadow=e.look==="shown"&&!t.material.userData.clear}setLook(e,t){for(let i of this.parts)i.group===e&&(i.look=t);this.opened=this.parts.some(i=>i.look!=="shown"),this.show()}light(e){e!==this.lit&&(this.lit=e,this.show())}centre(e){let t=this.bounds(this.parts[e]),i=t.isEmpty()?this.parts[e].g.getWorldPosition(new N):t.getCenter(new N);if(vo()){let s=as.distanceToPoint(i);s<0&&i.addScaledVector(as.normal,-s)}return i}pick(e){let t=[];if(this.parts.forEach((r,a)=>{if(this.visible(r))for(let o of r.meshes){let l=Om.copy(o.geometry.boundingBox||(o.geometry.computeBoundingBox(),o.geometry.boundingBox)).applyMatrix4(o.matrixWorld);if(e.ray.intersectsBox(l)){for(let c of e.intersectObject(o,!1))if(!vo()||as.distanceToPoint(c.point)>=-1e-5){let h=l.getSize(gd);t.push({i:a,d:c.distance,size:h.x*h.y*h.z,ghost:r.look==="ghost"});break}}}}),!t.length)return-1;let i=t.some(r=>!r.ghost)?t.filter(r=>!r.ghost):t,s=Math.min(...i.map(r=>r.d));return i.filter(r=>r.d<=s+.03).sort((r,a)=>r.size-a.size)[0].i}isOff(e){let t=this.parts[e].step;return t>0&&t<=Math.round(this.apart)}dispose(){this.root.removeFromParent()}}});function km(n,e,t,i,s,r){let a=e.length,o=e[0].length,l=n.size;for(let c=0;c<a;c++){let h=t+(i-t)*c/(a-1),f=e[c],u=Vm(f);for(let m=0;m<o;m++){let p=f[(m-1+o-1)%(o-1)],x=f[(m+1)%(o-1)],d=x[1]-p[1],g=p[0]-x[0],S=Math.hypot(d,g)||1;d/=S,g/=S,d*(f[m][0]-u[0])+g*(f[m][1]-u[1])<0===r&&(d=-d,g=-g),n.add(_i(h,f[m]),[0,d,g],[m/(o-1),h/s])}}for(let c=0;c<a-1;c++)for(let h=0;h<o-1;h++){let f=l+c*o+h,u=f+o,m=[0,n.n[f*3+1],n.n[f*3+2]];n.tri(f,f+1,u+1,m),n.tri(f,u+1,u,m)}}function zm(n,e,t,i,s){let r=e.length,a=[s,0,0],o=n.size+(t?0:1);t||n.add(_i(i,Vm(e)),a,wo);for(let c of e)n.add(_i(i,c),a,wo);if(!t){for(let c=0;c<r-1;c++)n.tri(o-1,o+c,o+c+1,a);return}let l=n.size;for(let c of t)n.add(_i(i,c),a,wo);for(let c=0;c<r-1;c++)n.tri(o+c,o+c+1,l+c+1,a),n.tri(o+c,l+c+1,l+c,a)}function Ns(n,e,t,i,s,r,a){if(s-i<1e-5)return;r=Math.max(2,r);let o=h=>i+(s-i)*h/(r-1),l=Array.from({length:r},(h,f)=>e(o(f))),c=t&&Array.from({length:r},(h,f)=>t(o(f)));km(n,l,i,s,a,!0),c&&km(n,c,i,s,a,!1),zm(n,l[r-1],c?.[r-1],s,-1),zm(n,l[0],c?.[0],i,1)}function bo(n,e,t,i,s,r){if(e.length<2)return;let a=n.size,o=(u,m)=>[u[0]-m[0],u[1]-m[1],u[2]-m[2]],l=oa(o(e[1],e[0])),c=Math.abs(l[1])>.9?[0,0,1]:[0,1,0],h=oa(_d(_d(l,c),l));e.forEach((u,m)=>{let p=oa(o(e[Math.min(m+1,e.length-1)],e[Math.max(m-1,0)])),x=pS(h,p);h=oa([h[0]-p[0]*x,h[1]-p[1]*x,h[2]-p[2]*x]);let d=_d(p,h),g=r&&r(-u[0]);for(let S=0;S<=i;S++){let C=vn*S/i,w=Math.cos(C),R=Math.sin(C),b=[h[0]*w+d[0]*R,h[1]*w+d[1]*R,h[2]*w+d[2]*R],_=0;if(g){let E=u[1]-g[0],D=u[2]-g[1],P=Math.hypot(E,D),O=P<1e-5?1:(b[1]*E+b[2]*D)/P;_=.8*(1-yd((O+.25)/1.05))}n.add([u[0]+b[0]*t,u[1]+b[1]*t,u[2]+b[2]*t],b,[S/i,-u[0]/s],_)}});let f=i+1;for(let u=0;u<e.length-1;u++)for(let m=0;m<i;m++){let p=a+u*f+m,x=p+f,d=n.n.slice(p*3,p*3+3);n.tri(p,p+1,x+1,d),n.tri(p,x+1,x,d)}for(let u of[!1,!0]){let m=u?e.length-1:0,p=oa(u?o(e[m],e[m-1]):o(e[0],e[1])),x=n.size;n.add(e[m],p,wo);for(let d=0;d<=i;d++)n.add(n.p.slice((a+m*f+d)*3,(a+m*f+d)*3+3),p,wo);for(let d=0;d<i;d++)n.tri(x,x+1+d,x+2+d,p)}}var gt,vn,rh,yd,In,Bm,wo,oa,_d,pS,Md,_i,Vm,aa,sr,vd,mS,Hi,ah=Vt(()=>{Cn();Is();ud();Hn();gt=.001,vn=Math.PI*2,rh=n=>Math.min(1,Math.max(0,n)),yd=n=>(n=rh(n),n*n*(3-2*n)),In=n=>[-Math.cos(n),Math.sin(n)],Bm=n=>Math.atan2(n[1],-n[0]),wo=[.25,.02],oa=n=>{let e=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/e,n[1]/e,n[2]/e]},_d=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],pS=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],Md=class{p=[];n=[];t=[];c=[];i=[];get size(){return this.p.length/3}add(e,t,i,s=0){this.p.push(e[0],e[1],e[2]),this.n.push(t[0],t[1],t[2]),this.t.push(i[0],i[1]);let r=1-s;this.c.push(r,r,r)}tri(e,t,i,s){let r=this.p,a=e*3,o=t*3,l=i*3,c=r[o]-r[a],h=r[o+1]-r[a+1],f=r[o+2]-r[a+2],u=r[l]-r[a],m=r[l+1]-r[a+1],p=r[l+2]-r[a+2];(h*p-f*m)*s[0]+(f*u-c*p)*s[1]+(c*m-h*u)*s[2]>=0?this.i.push(e,t,i):this.i.push(e,i,t)}geometry(){let e=new En;return e.setAttribute("position",new Gt(this.p,3)),e.setAttribute("normal",new Gt(this.n,3)),e.setAttribute("uv",new Gt(this.t,2)),e.setAttribute("color",new Gt(this.c,3)),e.setIndex(this.i),e}},_i=(n,e)=>[-n,e[0],e[1]],Vm=n=>{let e=0,t=0,i=n.length-1;for(let s=0;s<i;s++)e+=n[s][0],t+=n[s][1];return[e/i,t/i]},aa=(n,e,t,i=0)=>Array.from({length:t+1},(s,r)=>{let a=In(vn*r/t+i);return[n[0]+a[0]*e,n[1]+a[1]*e]}),sr=[0,0];vd=new Map,mS=n=>{let e=JSON.stringify(n);return vd.has(e)||vd.set(e,rs(n,{map:n.map&&Mo(n.map),occ:!0})),vd.get(e)},Hi=class n{constructor(e,t=.95,i){let s=re.cable[e],r=s.spec;Object.assign(this,{id:e,spec:r,data:s,length:t,R:s.outerR*gt,n:r.Layers.length,cores:Math.max(1,r.Cores),root:new qt,peel:-1,exploded:!1,spread:0,lit:-1,polys:new Map,rings:new Map}),this.step=i??Math.min(Math.min(.06,Math.max(.022,this.R*3.4)),.5/Math.max(1,this.n-1)),this.piece=Math.max(.012,this.R*1.7),this.gap=this.piece*.62,this.explodedLength=this.n*this.piece+(this.n-1)*this.gap,this.layers=r.Layers.map((l,c)=>{let h=new qt;this.root.add(h);let f=s.finishes[c].map(mS),u=f.map(m=>{let p=new Ft(new En,m);return p.castShadow=p.receiveShadow=!0,h.add(p),p});return{l,i:c,g:h,mats:f,meshes:u,look:"shown",key:"",tile:s.finishes[c][0].map?Mo(s.finishes[c][0].map).tile:.1}});let a=this.R*1.05+8e-4,o=this.cap=new Ft(new Ka(a,a,.03,48).rotateZ(Math.PI/2),rs(s.cap));o.position.x=t-.012,o.castShadow=o.receiveShadow=!0,this.root.add(o),this.setPeel(0)}beta(e){return Math.PI+vn*e/this.cores+(this.spec.Cores===4?Math.PI/4:0)}twist(e){let t=this.spec;return!t.Sector&&t.Cores>1&&t.CoreLay>0?vn*e/t.CoreLay:0}centre(e,t){if(this.spec.Sector)return this.centroid(e);if(this.spec.Cores<2)return sr;let i=In(this.beta(e)+this.twist(t)),s=this.data.coreRing*gt;return[i[0]*s,i[1]*s]}poly(e){if(this.polys.has(e))return this.polys.get(e);let t=this.data.sectorApex*gt,i=(this.spec.ConductorR-this.spec.CornerR)*gt,s=this.beta(e),r=Math.PI/this.spec.Cores,a=In(s),o=[a[0]*t,a[1]*t],l=u=>{let m=In(s+u*r),p=o[0]*m[0]+o[1]*m[1],x=-p+Math.sqrt(Math.max(0,p*p-(t*t-i*i)));return[o[0]+m[0]*x,o[1]+m[1]*x]},c=Bm(l(-1)),h=Bm(l(1));for(;h<c;)h+=vn;let f=[o];for(let u=0;u<=14;u++){let m=In(c+(h-c)*u/14);f.push([m[0]*i,m[1]*i])}return this.polys.set(e,f),f}centroid(e){let t=this.poly(e);return[t.reduce((i,s)=>i+s[0],0)/t.length,t.reduce((i,s)=>i+s[1],0)/t.length]}static away(e,t){let i=!0,s=!0,r=1e9;for(let a=0;a<t.length;a++){let o=t[a],l=t[(a+1)%t.length],c=l[0]-o[0],h=l[1]-o[1],f=e[0]-o[0],u=e[1]-o[1],m=c*u-h*f;m>0&&(s=!1),m<0&&(i=!1);let p=rh((f*c+u*h)/Math.max(1e-12,c*c+h*h));r=Math.min(r,Math.hypot(o[0]+c*p-e[0],o[1]+h*p-e[1]))}return i||s?0:r}ring(e,t,i){let s=`${e} ${t.toFixed(3)} ${i}`;if(this.rings.has(s))return this.rings.get(s);let r=this.poly(e),a=this.centroid(e),o=t*gt,l=Array.from({length:i+1},(c,h)=>{let f=In(vn*h/i),u=0,m=this.spec.ConductorR*gt*2+o;for(let p=0;p<22;p++){let x=(u+m)/2;n.away([a[0]+f[0]*x,a[1]+f[1]*x],r)<o?u=x:m=x}return[a[0]+f[0]*u,a[1]+f[1]*u]});return this.rings.set(s,l),l}stations(e,t,i){return Math.min(400,Math.max(2,Math.ceil((t-e)/i)+1))}shape(e,t,i,s){let{l:r,tile:a}=e,o=e.mats.map(()=>new Md),l=this.spec,c=this.cores,h=l.Sector?72:40,f=!l.Sector&&c>1&&l.CoreLay>0;if(r.Kind==="Wires"||r.Kind==="WaveWires")if(r.PerCore)for(let u=0;u<c;u++)this.wires(o,r,u,t,i);else this.wires(o,r,-1,t,i);else if(r.Kind==="Conductor")for(let u=0;u<c;u++){let m=o[Math.min(u,o.length-1)];if(l.Sector){let p=this.ring(u,l.CornerR,h);Ns(m,()=>p,null,t,i,2,a)}else l.Strands>0?this.strands(m,u,t,i,a):Ns(m,p=>aa(this.centre(u,p),l.ConductorR*gt,h),null,t,i,f?this.stations(t,i,.01):2,a)}else if(r.Kind==="Filler")if(this.exploded)this.fillerPiece(o[0],r.To*gt,t,i,a);else{let u=this.data.coreEnvelope,m=(l.Cores>1&&u>r.To-.2?u-.2:r.To)*gt;Ns(o[0],()=>aa(sr,m,96),null,t,i-6e-4,2,a)}else this.annulus(o,r,t,i,a,f,s,h);return o}fillerPiece(e,t,i,s,r){let l=this.spec,c=this.cores,h=this.data.coreBuild,f=l.Sector&&Array.from({length:c},(d,g)=>this.poly(g)),u=d=>{for(let g=0;g<c;g++)if(l.Sector?n.away(d,f[g])<(l.CornerR+h)*gt:Math.hypot(d[0]-this.centre(g,0)[0],d[1]-this.centre(g,0)[1])<(l.ConductorR+h)*gt)return!0;return!1},m=[],p=[];for(let d=0;d<360;d++){let g=In(vn*d/360),S=b=>[g[0]*b,g[1]*b],C=(b,_,E)=>{for(let D=0;D<14;D++){let P=(b+_)/2;u(S(P))===E?b=P:_=P}return(b+_)/2},w=-1,R=-1;for(let b=0;b<=60;b++)u(S(t*b/60))&&(w<0&&(w=b),R=b);if(w<0){m.push(t*.55),p.push(t*.55);continue}m.push(w===0?0:C(t*(w-1)/60,t*w/60,!1)),p.push(R===60?t:C(t*R/60,t*(R+1)/60,!0))}m.push(m[0]),p.push(p[0]);let x=(d,g)=>Array.from({length:361},(S,C)=>{let w=In(vn*C/360+this.twist(g)),R=d?d[C]:t;return[w[0]*R,w[1]*R]});Ns(e,d=>x(null,d),d=>x(p,d),i,s,6,r),c>1&&Ns(e,d=>x(m,d),null,i,s,6,r)}annulus(e,t,i,s,r,a,o,l){let c=t.Kind==="Paper"?Math.max(1,t.Plies):1,h=t.Kind==="Corrugated",f=e[e.length-1],u=this.cores,m=this.spec;for(let p=0;p<c;p++){let x=(t.To-t.From)/c,d=t.To-p*x,g=d-x,S=s+(c>1&&o?p/c*this.step*.8:0);if(t.PerCore)for(let C=0;C<u;C++){let w=e[t.CoreColours?Math.min(C,e.length-1):0];t.Kind==="Tape"&&t.CoreColours?(this.core(w,C,g,g+x*.35,i,S,r,a,l),this.core(f,C,g+x*.35,d,i,S-(o?.004:0),r,a,l)):this.core(w,C,g,d,i,S,r,a,l)}else{let C=w=>h?.0011*Math.sin(vn*w/.009):0;Ns(e[0],w=>aa(sr,d*gt+C(w),96),w=>aa(sr,g*gt+C(w),96),i,S,h?this.stations(i,S,.0015):2,r)}}if(t.Kind==="SteelTape"&&e.length>1)for(let p=0;p<4;p++){let x=[],d=t.To*gt+2e-4;for(let g=i;g<=s;g+=.004){let S=In(p*Math.PI/2+vn*g/Math.max(.02,t.Lay));x.push(_i(g,[S[0]*d,S[1]*d]))}bo(f,x,35e-5,4,.1)}if(t.Ribs)for(let p=0;p<u;p++)for(let x=0;x<t.Ribs[p];x++){let d=(m.ConductorR+t.To)*gt,g=C=>{let w=this.centre(p,C),R=In(this.beta(p)+this.twist(C)+(x-(t.Ribs[p]-1)/2)*.32);return _i(C,[w[0]+R[0]*d,w[1]+R[1]*d])},S=[];for(let C=i;C<s-1e-6;C+=.01)S.push(g(C));S.push(g(s)),bo(e[Math.min(p,e.length-1)],S,6e-4,6,.1)}}core(e,t,i,s,r,a,o,l,c){let h=this.spec;if(h.Sector){let m=this.ring(t,h.CornerR+s,c),p=this.ring(t,h.CornerR+i,c);Ns(e,()=>m,()=>p,r,a,2,o);return}let f=(h.ConductorR+i)*gt,u=(h.ConductorR+s)*gt;Ns(e,m=>aa(this.centre(t,m),u,c,this.twist(m)),m=>aa(this.centre(t,m),f,c,this.twist(m)),r,a,l?this.stations(r,a,.01):2,o)}strands(e,t,i,s,r){let a=0;for(;1+3*a*(a+1)<this.spec.Strands;)a++;let o=2*this.spec.ConductorR*gt/(2*a+1);for(let l=0;l<=a;l++)for(let c=0,h=l?6*l:1;c<h;c++){let f=(l%2?-1:1)*.16,u=vn*c/h,m=[];for(let p=i;;p+=.008){let x=Math.min(p,s),d=this.centre(t,x),g=In(u+vn*x/f+this.twist(x));if(m.push(_i(x,l?[d[0]+g[0]*l*o,d[1]+g[1]*l*o]:d)),p>=s)break}bo(e,m,o*.485,l?9:10,r,p=>this.centre(t,p))}}wires(e,t,i,s,r){let a=t.Kind==="WaveWires",o=i<0?0:this.spec.ConductorR*gt,l=t.Count+t.AltCount,c=t.AltCount?t.Count*t.WireD/(t.Count*t.WireD+t.AltCount*t.AltWireD):1;for(let h=0;h<l;h++){let f=h>=t.Count,u=f?t.AltWireD:t.WireD,m=o+(t.From+u/2)*gt,p=vn*(f?c+(1-c)*(h-t.Count+.5)/t.AltCount:c*(h+.5)/Math.max(1,t.Count)),x=[];for(let d=s,g=a?.006:.008;;d+=g){let S=Math.min(d,r),C=i<0?sr:this.centre(i,S),w=p+(a?.42*Math.sin(vn*S/.24):t.Lay?vn*S/t.Lay:0);i>=0&&(w+=this.twist(S));let R=In(w);if(x.push(_i(S,[C[0]+R[0]*m,C[1]+R[1]*m])),d>=r)break}if(bo(e[f?1:0],x,u/2*gt*.97,u>1.3?12:9,.1,d=>i<0?sr:this.centre(i,d)),!f&&t.AltCount>0&&e.length>2){let d=x.length-1,g=oa([x[d][0]-x[d-1][0],x[d][1]-x[d-1][1],x[d][2]-x[d-1][2]]);x[d]=[x[d][0]+g[0]*8e-4,x[d][1]+g[1]*8e-4,x[d][2]+g[2]*8e-4],bo(e[2],x,u/2*gt*.6,6,.1)}}}build(e,t,i,s){let r=`${t} ${i} ${s} ${this.exploded}`;e.key!==r&&(e.key=r,this.shape(e,t,i,s).forEach((a,o)=>{e.meshes[o].geometry.dispose(),e.meshes[o].geometry=a.geometry()}))}endOf(e){return-(this.n-1-e)*this.step*yd(this.peel-e)}setPeel(e){e=Math.min(this.n-1,Math.max(0,e)),e!==this.peel&&(this.peel=e,this.exploded||this.layers.forEach(t=>this.strip(t)),this.root.updateMatrixWorld(!0))}strip(e){let t=rh(this.peel-e.i),i=(this.n-1-e.i)*this.step,s=t>0&&i>0;if(this.build(e,-this.length,s?-i:0,s),!(s&&t<1&&e.look!=="hidden")){e.off&&(e.off.visible=!1);return}e.off||(e.off=new qt,e.offMats=e.mats.map(Pm),this.shape(e,-i,0,!1).forEach((o,l)=>{let c=new Ft(o.geometry(),e.mats[l]);c.receiveShadow=!0,e.off.add(c)}),this.root.add(e.off)),e.off.visible=!0,e.off.position.x=-yd(t)*(i+this.R*1.5);let a=rh((t-.5)/.45);e.off.children.forEach((o,l)=>{let c=e.offMats[l];a>0||e.look==="ghost"?(c.uniforms.solid.value=e.look==="ghost"?0:1-a,c.uniforms.fade.value=1-a,o.material=c,o.layers.set(1)):(o.material=e.mats[l],o.layers.set(0))})}setExploded(e){if(e!==this.exploded){this.exploded=e,this.cap.visible=!e;for(let t of this.layers)t.off&&(t.off.visible=!1),e?this.build(t,-this.piece,0,!1):this.strip(t);this.setSpread(0)}}offset(e){return this.exploded?(this.n-1-e)*(this.piece+this.gap)*this.spread:0}setSpread(e){this.spread=e;for(let t of this.layers)t.g.position.x=this.offset(t.i);this.root.updateMatrixWorld(!0)}showLayers(){for(let e of this.layers)e.meshes.forEach((t,i)=>{t.visible=e.look!=="hidden",t.material=qc(e.mats[i],e.look,e.i===this.lit),t.layers.set(e.look==="ghost"?1:0),t.castShadow=e.look==="shown"})}setLook(e,t){this.layers[e].look=t,this.showLayers(),this.exploded||this.strip(this.layers[e])}light(e){e!==this.lit&&(this.lit=e,this.showLayers())}pick(e){let t=-1,i=1e9;for(let s of this.layers){if(s.look==="hidden")continue;let r=e.intersectObjects(s.meshes,!1)[0];r&&r.distance+(s.look==="ghost"?1e3:0)<i&&(i=r.distance+(s.look==="ghost"?1e3:0),t=s.i)}return t}outermost(e,t,i){let s=this.spec.Layers[e],r=this.spec,a=sr,o=-1e9;if(!s.PerCore)return[i[0]*s.To*gt,i[1]*s.To*gt];for(let l=0;l<this.cores;l++)for(let c of r.Sector?this.ring(l,r.CornerR+s.To,40):[(h=>[h[0]+i[0]*(r.ConductorR+(s.Kind==="Conductor"?0:s.To))*gt,h[1]+i[1]*(r.ConductorR+(s.Kind==="Conductor"?0:s.To))*gt])(this.centre(l,t))]){let h=c[0]*i[0]+c[1]*i[1];h>o&&(o=h,a=c)}return a}bared(e,t){let i=this.endOf(e),s=e===0?i-this.step*.8:i-Math.min(this.step*.5,Math.abs(i-this.endOf(e-1))*.5),r=Math.hypot(t.y,t.z)||1;return new N(..._i(s,this.outermost(e,s,[t.y/r,t.z/r])))}onSurface(e,t){let i=this.exploded?0:this.endOf(e),s=this.exploded?-this.piece:e===0?i-this.step*.7:this.endOf(e-1);if(!this.exploded&&i-s<this.step*.3)return null;let r=(i+s)/2,a=Math.hypot(t.y,t.z)||1,o=new N(..._i(r,this.outermost(e,r,[t.y/a,t.z/a])));return o.x+=this.offset(e),o}onFace(e){let t=this.spec.Layers[e],i=this.spec,s=(this.exploded?0:this.endOf(e))+5e-4,r=(t.From+t.To)/2,a=Math.PI*(.62+.26*e),o;if(t.PerCore)if(i.Sector)o=t.Kind==="Conductor"?this.centroid(0):this.ring(0,i.CornerR+r,72)[36];else{let c=this.centre(0,s);if(t.Kind==="Conductor")o=c;else{let h=In(i.Cores>1?this.beta(0)+this.twist(s)+(e%3-1)*.35:a),f=(i.ConductorR+r)*gt;o=[c[0]+h[0]*f,c[1]+h[1]*f]}}else{let c=this.data.coreEnvelope,h=(t.Kind==="Filler"?Math.max(0,c+(t.To-c)/2):r)*gt;t.Kind==="Filler"&&i.Cores>1&&(a=this.beta(0)+Math.PI/i.Cores);let f=In(a);o=[f[0]*h,f[1]*h]}let l=new N(..._i(s,o));return l.x+=this.offset(e),l}dispose(){this.root.removeFromParent();for(let e of this.layers)e.meshes.forEach(t=>t.geometry.dispose()),e.off?.children.forEach(t=>t.geometry.dispose()),e.offMats?.forEach(t=>t.dispose());this.cap.geometry.dispose(),this.cap.material.dispose()}}});function Gi(n,e){let t=n*Sd,i=e*Sd,s=Math.sin(t),r=Math.cos(t),a=Math.sin(i),o=Math.cos(i);return[new N(-r,0,-s),new N(-s*a,o,r*a),new N(-s*o,-a,r*o)]}function Nn(n){xt!==n&&(xt?.leave?.(),xt=n,wS(),ae("cover").replaceChildren(),vi.style.visibility="",Rd(!1),G.ortho=!1,Et.showFloor(!0),yn.clear(),ca=null,ot())}function Us(n,e,t=null){G.yaw=G.fitYaw=n,G.pitch=G.fitPitch=e,G.standard=t,G.zoom=1,G.pan.set(0,0,0),ot()}function Mi(n,e){Us(n,e),$m=bd}function da(){G.zoom=1,G.pan.set(0,0,0),G.fitYaw=G.yaw,G.fitPitch=G.pitch,ot()}function fa(n){G.zoom=Math.min(3,Math.max(.05,G.zoom*n)),ot()}function Si(n=12,e=1.12){Cd(),qm();let t=Bt.matches?0:1;st.yaw=G.yaw+n*t,st.pitch=G.pitch,st.dist=rn.dist*(t?e:1),st.pivot.copy(rn.pivot),st.sx=rn.sx,st.sy=rn.sy,ot()}function qm(){ar=xt.frame();let n=xt.insets(),e=Math.max(50,G.w),t=Math.max(50,G.h),i=rr*Math.max(.2,e/t),s=-1+2*n.left/e,r=Math.max(s+.1,1-2*n.right/e),a=-1+2*n.foot/t,o=Math.max(a+.1,1-2*n.top/t),[l,c,h]=Gi(G.fitYaw,G.fitPitch),f=ar.half,u=new N,m=-1e9,p=-1e9,x=-1e9,d=-1e9;for(let S=0;S<8;S++){u.set(S&1?f.x:-f.x,S&2?f.y:-f.y,S&4?f.z:-f.z);let C=u.dot(l),w=u.dot(c),R=G.ortho?0:u.dot(h);m=Math.max(m,C-r*i*R),p=Math.max(p,-C+s*i*R),x=Math.max(x,w-o*rr*R),d=Math.max(d,-w+a*rr*R)}let g=Math.max(.02,(m+p)/((r-s)*i),(x+d)/((o-a)*rr));rn.sx=(m-p-(s+r)*i*g)/2*G.zoom,rn.sy=(x-d-(a+o)*rr*g)/2*G.zoom,rn.dist=g*G.zoom,rn.pivot.copy(ar.at).add(G.pan)}function xS(n){let e=(f,u,m)=>Math.abs(f-u)<m,t=ar.half.length()||1,i=((G.yaw-st.yaw)%360+540)%360-180,s=e(i,0,.01)&&e(st.pitch,G.pitch,.01)&&e(st.dist,rn.dist,rn.dist*1e-4)&&st.pivot.distanceTo(rn.pivot)<t*1e-4&&e(st.sx,rn.sx,t*1e-4)&&e(st.sy,rn.sy,t*1e-4);(s||Bt.matches)&&(n=1),st.yaw+=i*n,st.pitch=To(st.pitch,G.pitch,n),st.dist=To(st.dist,rn.dist,n),st.pivot.lerp(rn.pivot,n),st.sx=To(st.sx,rn.sx,n),st.sy=To(st.sy,rn.sy,n);let[r,a,o]=Gi(st.yaw,st.pitch),l=ar.half.length(),c=G.ortho?Math.max(st.dist,l*3+.1):st.dist,h=G.now;return h.position.copy(st.pivot).addScaledVector(r,st.sx).addScaledVector(a,st.sy).addScaledVector(o,-c),h.quaternion.setFromRotationMatrix(new ft().makeBasis(r,a,o.clone().negate())),h.near=Math.min(.5,Math.max(.002,c*.03)),h.far=c+l*12+20+(xt.deep||0),G.ortho?(cs.top=st.dist*rr,cs.bottom=-cs.top,cs.right=cs.top*G.w/G.h,cs.left=-cs.right):Ad.aspect=G.w/G.h,h.updateProjectionMatrix(),h.updateMatrixWorld(!0),Et.look.copy(st.pivot),Et.update(st.yaw,xt.shown?.()||ar,c,xt.ground?.()),!s}function Cd(){let n=wd.clientWidth,e=wd.clientHeight;!n||!e||n===G.w&&e===G.h&&Ot.getPixelRatio()===Math.min(devicePixelRatio,2)||(G.w=n,G.h=e,Ot.setPixelRatio(Math.min(devicePixelRatio,2)),Ot.setSize(n,e,!1),ot())}function Ym(n){if(bd+=n,Cd(),!xt||!G.w)return;let e=vS(n),t=xt.tick?.(n)||e,i=yi(dn.print.value0??0,hs?1:0,Bt.matches?1:n*4);if(i!==(dn.print.value0??0)&&(dn.print.value0=i,dn.print.value=Hm(i),t=!0),ca&&xt.hover){let a=ca;ca=null,xt.hover(a.x,a.y)&&(t=!0)}if(!t&&!la)return;let s=la;if(la=!1,xt.limit&&xt.limit(),xt.paint){xt.paint(n)&&(la=!0);return}qm();let r=To(xt.slow||9,9,Hm((bd-$m-.5)/1.8));Ot.shadowMap.needsUpdate=s||t!=="flow",xS(1-Math.exp(-n*(yn.size||xt.quick?9:r)))&&(la=!0),xt.flat||(Ot.info.reset(),Et.render(G.now,G.w,G.h)),SS(),xt.over?.(),bS()}function Zm(n){requestAnimationFrame(Zm);let e=Math.min(.05,(n-Gm)/1e3||.016);Gm=n,Ym(e)}function Ed(n,e){let t=dh(),[i,s]=Gi(st.yaw,st.pitch),r=Math.max(.3,ar.half.length()*1.3);G.pan.addScaledVector(i,-n*t).addScaledVector(s,e*t).clampLength(0,r),ot()}function vS(n){if(!Ro.size)return!1;let e=(...r)=>r.some(a=>Ro.has(a))?1:0,t=e("d","ArrowRight")-e("a","ArrowLeft"),i=e("w","ArrowUp")-e("s","ArrowDown"),s=e("q","-")-e("e","=","+");return(t||i)&&(Pd?Ed(t*300*n,-i*300*n):Jm(-t*90*n,i*60*n,1)),s&&fa(Math.exp(s*1.2*n)),!0}function or(n,e){return Td.setFromCamera(new We(n/G.w*2-1,1-e/G.h*2),G.now),Td}function Fs(n,e="600 13px Inter, sans-serif"){let t=e+n;return ch.has(t)||(Wm.font=e,ch.set(t,Wm.measureText(n).width)),ch.get(t)}function Jt(n){Eo.copy(n).applyMatrix4(G.now.matrixWorldInverse);let e=Eo.z<0;return Eo.applyMatrix4(G.now.projectionMatrix),{x:(Eo.x+1)/2*G.w,y:(1-Eo.y)/2*G.h,front:e}}function SS(){Id=new Set,Ld="",Ao=""}function bS(){Qm.innerHTML=`<path class="lead" d="${Ld}"/>${Ao}`;for(let[n,e]of ua)Id.has(n)||(e.remove(),ua.delete(n))}function wS(){for(let n of ua.values())n.remove();ua.clear(),Qm.innerHTML=""}var gS,Hm,To,Sd,Bt,Ne,yi,Xm,rr,vi,Ot,Et,Ad,cs,G,st,rn,ar,hs,Rd,xt,la,$m,bd,ot,bi,dh,wd,Gm,yn,ca,oh,lh,ha,hh,uh,Ln,Qn,Jm,Km,jm,Ro,_S,Pd,Td,Qm,yS,ua,Id,Ld,Ao,Wm,ch,Eo,MS,Ds,ct,us,eg,Os=Vt(()=>{Cn();Is();Vi();gS=n=>Math.min(1,Math.max(0,n)),Hm=n=>(n=gS(n),n*n*(3-2*n)),To=(n,e,t)=>n+(e-n)*t,Sd=Math.PI/180,Bt=matchMedia("(prefers-reduced-motion: reduce)"),Ne=()=>innerWidth<1100||innerHeight<480,yi=(n,e,t)=>Math.abs(e-n)<=t?e:n+Math.sign(e-n)*t,Xm=30,rr=Math.tan(Xm/2*Sd),vi=ae("gl"),Ot=new kc({canvas:vi,antialias:!0,powerPreference:"high-performance"});Ot.toneMapping=io;Ot.toneMappingExposure=.72;Ot.shadowMap.enabled=!0;Ot.shadowMap.type=Ks;Ot.shadowMap.autoUpdate=!1;Ot.localClippingEnabled=!0;Ot.info.autoReset=!1;Et=new Xc(Ot),Ad=new pn(Xm,1,.01,100),cs=new ns(-1,1,1,-1,.01,100);Ad.layers.enableAll();cs.layers.enableAll();G={yaw:172,pitch:10,zoom:1,pan:new N,ortho:!1,fitYaw:172,fitPitch:10,standard:"corner",w:1,h:1,get now(){return this.ortho?cs:Ad}},st={yaw:172,pitch:10,dist:1,pivot:new N,sx:0,sy:0},rn={dist:1,pivot:new N,sx:0,sy:0},ar={at:new N,half:new N(.1,.1,.1)},hs=!1,Rd=n=>{hs=n,ot()},xt=null,la=!0,$m=-10,bd=0,ot=()=>{la=!0};bi=st,dh=()=>2*st.dist*rr/Math.max(1,G.h),wd=ae("stage");new ResizeObserver(()=>{Cd(),ot()}).observe(wd);Gm=0;requestAnimationFrame(Zm);window.networkAnatomy={run(n){for(let e=0;e<n*30;e++)ot(),Ym(1/30)},renderer:Ot,cam:G,scene:Et.scene};yn=new Map,ca=null,oh=0,lh=null,ha=!1,hh=null,uh=!1,Ln=matchMedia("(pointer: coarse)").matches,Qn=()=>Ln?"Tap":"Click";Jm=(n,e,t)=>{G.yaw+=n*t,G.pitch=Math.min(85,Math.max(-85,G.pitch+e*t)),G.standard=null,xt.turned?.(),ot()},Km=n=>{let e=vi.getBoundingClientRect();return{x:n.clientX-e.left,y:n.clientY-e.top}};vi.addEventListener("pointerdown",n=>{Ln=n.pointerType==="touch",document.body.classList.toggle("touch",Ln),document.activeElement?.blur?.(),vi.setPointerCapture(n.pointerId);let e=Km(n);if(yn.set(n.pointerId,e),yn.size===1)hh=e,ha=n.button>0,uh=n.button>0||n.shiftKey;else{let[t,i]=[...yn.values()];oh=Math.hypot(t.x-i.x,t.y-i.y),lh={x:(t.x+i.x)/2,y:(t.y+i.y)/2},ha=uh=!0}});vi.addEventListener("pointermove",n=>{let e=Km(n),t=yn.get(n.pointerId);if(!t){n.pointerType!=="touch"&&(Ln=!1,document.body.classList.remove("touch"),ca=e);return}if(yn.set(n.pointerId,e),yn.size>=2){let[i,s]=[...yn.values()],r=Math.hypot(i.x-s.x,i.y-s.y),a={x:(i.x+s.x)/2,y:(i.y+s.y)/2};r>1&&oh>1&&fa(oh/r),Ed(a.x-lh.x,a.y-lh.y),oh=r,lh=a;return}Math.hypot(e.x-hh.x,e.y-hh.y)>(Ln?10:5)&&(ha=!0),ha&&!xt.flat&&(uh?Ed(e.x-t.x,e.y-t.y):Jm(e.x-t.x,e.y-t.y,.3))});jm=n=>{let e=yn.get(n.pointerId);yn.delete(n.pointerId),e&&!yn.size&&!ha&&n.type==="pointerup"&&xt.press?.(e.x,e.y),yn.size===1&&(hh=[...yn.values()][0],ha=uh=!0),ot()};vi.addEventListener("pointerup",jm);vi.addEventListener("pointercancel",jm);vi.addEventListener("pointerleave",()=>{yn.size||(ca=null,xt?.hover?.(-1,-1),ot())});vi.addEventListener("contextmenu",n=>n.preventDefault());vi.addEventListener("wheel",n=>{n.preventDefault(),fa(Math.exp(Math.min(120,Math.max(-120,n.deltaMode?n.deltaY*30:n.deltaY))*.0016))},{passive:!1});Ro=new Set,_S=n=>/^(INPUT|TEXTAREA|SELECT)$/.test(n.target.tagName);addEventListener("keydown",n=>{if(n.ctrlKey||n.metaKey||n.altKey)return;if(_S(n)){n.key==="Escape"&&n.target.blur();return}if((n.key===" "||n.key==="Enter")&&/^(BUTTON|A)$/.test(n.target.tagName))return;let e=n.key.length===1?n.key.toLowerCase():n.key;if(xt?.modal?.()){e==="Escape"&&xt.key(e,n);return}if(/^(w|a|s|d|q|e|-|=|\+|ArrowUp|ArrowDown|ArrowLeft|ArrowRight)$/.test(e)&&!xt?.flat){if(/^Arrow/.test(e)&&n.target.closest?.("[data-scroll]"))return;Ro.add(e),n.preventDefault();return}xt?.key?.(e,n)&&n.preventDefault()});addEventListener("keyup",n=>{Ro.delete(n.key.length===1?n.key.toLowerCase():n.key),Pd=n.shiftKey});addEventListener("blur",()=>Ro.clear());Pd=!1;addEventListener("keydown",n=>{Pd=n.shiftKey});Td=new no;Td.layers.enableAll();Qm=ae("lines"),yS=ae("tags"),ua=new Map,Ld="",Ao="",Wm=document.createElement("canvas").getContext("2d"),ch=new Map;document.fonts?.ready.then(()=>{ch.clear(),ot()});Eo=new N;MS=n=>n.front&&n.x>0&&n.y>0&&n.x<G.w&&n.y<G.h;Ds=n=>n.toFixed(1),ct={inside:MS,line(n,e,t){let i=`M${Ds(n.x)} ${Ds(n.y)}L${Ds(e.x)} ${Ds(e.y)}`;t?Ao+=`<path class="${t}" d="${i}"/>`:Ld+=i},dot(n,e="dot",t=2.5){Ao+=`<circle class="${e}" cx="${Ds(n.x)}" cy="${Ds(n.y)}" r="${t}"/>`},svg(n){Ao+=n},tag(n,e,t,i,s,r){Id.add(n);let a=ua.get(n);a||(a=A(r?"button":"div"),ua.set(n,a),yS.append(a));let o=Array.isArray(s)?s.join(""):s;return a.dataset.t!==o&&(a.dataset.t=o,Array.isArray(s)?a.replaceChildren(...s.map((l,c)=>A(["i","span","em"][c],{},l))):a.textContent=s),a.className!==i&&(a.className=i),a.onclick=r||null,a.style.transform=`translate(${Ds(e)}px,${Ds(t)}px)`,a},name(n,e,t,i){let s=Fs(t)+16,r=Math.min(G.w-s-4,Math.max(4,e.x+12)),a=Math.min(G.h-28,Math.max(4,e.y-32));this.line(e,{x:r+6,y:a+20},i?"lead lit":"lead"),this.dot(e,i?"dot lit":"dot",3),this.tag(n,r,a,"label"+(i?" lit":""),t)}},us=n=>A("p.viewnote",{},n),eg=n=>n>=1?`${ls(n,2)} m`:`${ls(n*1e3,2)} mm`});async function ug(n,e){let t=++Nd;if(Nn(yg),document.body.dataset.mode="inspect",v.id!==n||!v.ready){v.id=n,v.ready=!1;let i=ra(n);zd.add(i.Name),Vd.delete(i.Category),tg&&Bd.put([n,...Bd.all().filter(r=>r!==n)].slice(0,7)),tg=!0,Ne()&&(v.list=!1),St(),ae("wait").hidden=!1;let s;try{s=re.cable[n]?new Hi(n):await Ls.make(n)}catch{t===Nd&&(ae("wait").hidden=!0,v.message="That model could not be loaded. Check the connection and try again.",va());return}if(t!==Nd){s.dispose();return}CS(),v.cable=s instanceof Hi?s:null,v.kit=v.cable?null:s,Et.scene.add(s.root),s.root.updateMatrixWorld(!0),Object.assign(v,{target:0,current:0,focus:-1,hover:-1,section:!1,exploded:!1,playing:!1,spread:0,alone:null,cutAxis:2,cutAt:.45,ready:!0,still:0}),v.looks.clear(),$c(!1),e&&(v.target=v.current=Math.min(ei(),e)),v.message=v.target?v.cable?"":Xd(v.target):PS(),dg(),ga("corner"),ae("wait").hidden=!0,Si(16,1.16),Wn()}else Et.scene.add((v.cable||v.kit).root),ga("corner"),Si(16,1.16),Wn();document.title=`${os(n)} \xB7 Network Anatomy`,St(),ae("left").querySelector(".item.on")?.scrollIntoView({block:"nearest"})}function CS(){v.cable?.dispose(),v.kit?.dispose(),v.cable=v.kit=null}function Wn(){let n=ae("stage");n.classList.remove("fade"),n.offsetWidth,n.classList.add("fade")}function dg(){v.cable?.setPeel(v.current),v.kit?.setApart(v.current)}function ga(n){let e=!!v.cable,t=re.item[v.id],[i,s]=n==="front"?[e?-90:180,0]:n==="side"?[e?0:90,0]:n==="top"?[e?0:180,90]:[e?-48:t.ViewYaw,e?20:t.ViewPitch];Us(i,s,n)}function fs(){v.section&&v.cable?ga("front"):ga("corner")}function ds(n){v.cable&&(v.section=!1),ga(n),Gn()}function LS(n){if(n<0)return;v.playing=!1;let e=v.cable?v.cable.spec.Layers[n].About:v.kit.parts[n].about;if(v.alone!==null||v.exploded||v.section&&v.kit)return v.focus=v.focus>=0&&xa(v.focus)===xa(n)?-1:n,v.focus>=0&&Tt(`${_a(n)}: ${e}`),St();v.focus=n;let t=ur();if(v.cable){let i=Pn(_a(n));n>=ei()?Tt(`The ${i}: nothing left to strip off it.`):(v.section&&(v.section=!1,fs()),n>=t?(v.target=n+1,Tt(n===t?`Stripped the ${i}.`:`Stripped back down through the ${i}.`)):(v.target=n,Tt(`Put the ${i} back on`+(n<t-1?", and the layers inside it.":"."))))}else{let i=v.kit.parts[n];i.step?i.step<=Math.round(v.kit.apart)?(v.target=i.step-1,Tt(`Undone: step ${i.step}, ${Pn(hr(i.step).Title)}`+(i.step<t?", and the steps after it.":"."))):i.step===t+1?(v.target=i.step,Tt(Xd(i.step))):Tt(`Not yet. Next is step ${t+1}: ${Pn(hr(t+1).Title)}.`):Tt(`${i.group}: that stays (it\u2019s the base or the wiring).`)}St(),fg()}function ma(n){let e=ur(),t=Math.min(ei(),Math.max(0,e+n));if(t!==e){if(v.exploded=!1,v.target=t,v.cable){let i=Pn(v.cable.spec.Layers[n>0?e:t].Name);Tt(n>0?`Stripped the ${i}.`:`Put the ${i} back on.`)}else Tt(n>0?Xd(t):`Undone: step ${e}, ${Pn(hr(e).Title)}.`);v.section&&n>0&&(v.section=!1,fs()),St()}}function pg(){let n=v.target>.5;v.playing=v.exploded=!1,v.section&&(v.section=!1,fs()),v.target=n?0:ei(),Tt(n?"All back together.":v.cable?"Every layer stripped back, each stepped to show the one beneath.":"Fully apart, a step at a time."),St()}function mg(){v.playing=!v.playing,v.playing&&(v.section&&(v.section=!1,fs()),v.exploded=!1,v.focus=-1,v.dir=v.target>ei()-.5?-1:1,v.still=100),St(),ot()}function $d(){if(v.cable)for(let n=0;n<v.cable.n;n++)v.cable.setLook(n,Io(n));else if(v.kit)for(let n of new Set(v.kit.parts.map(e=>e.group)))v.kit.setLook(n,Io(n));ot()}function vh(){let n=v.alone!==null;v.alone=null,v.looks.clear(),$d(),n&&da(),Tt("Everything\u2019s shown again."),St()}function qd(n){if(n<0)return;let e=xa(n);v.alone===e?(v.alone=null,Tt("The rest is back.")):(v.alone=e,Tt(`${_a(n)}, on its own.`)),v.focus=n,$d(),v.kit&&da(),St()}function cr(n,e){if(n<0)return;v.alone!==null&&(v.alone=null,v.kit&&da());let t=xa(n);v.looks.get(t)===e&&(e="shown"),e==="shown"?v.looks.delete(t):v.looks.set(t,e),Tt(`${_a(n)}: ${e==="hidden"?"hidden":e==="ghost"?"see-through":"shown again"}.`),v.focus=n,$d(),St()}function Lo(n){n!==hs&&(Rd(n),n?(ng=G.ortho,G.ortho=!0):G.ortho=ng)}function pa(n){let e=gg();n===e&&n!==1||(v.playing=!1,v.section&&(v.section=!1,fs()),Lo(!1),v.exploded=!1,e===2&&v.kit&&(v.target=0),v.labels=v.measure=n!==0&&!(Ne()&&n===4&&v.kit),n===0&&Tt("As it looks, with nothing over it."),n===1&&Tt("Every layer and the main parts named and numbered, as they are in the info sheet."),n===3&&(Lo(!0),Tt("Drawn in line, without perspective. The spacing between layers and parts is as the model\u2019s drawn, not a maker\u2019s drawing.")),n===4&&xg(),n===2&&(v.cable?(v.target=0,v.exploded=!0,fs(),Tt("Each layer drawn out along the cable, in the order they\u2019re built up. An illustration: the layers are at one scale, but the gaps aren\u2019t real.")):(v.target=ei(),Tt("Fully apart, a step at a time. The parts are laid out beside it to be seen, not where they\u2019d be put."))),St())}function xg(){v.playing=v.exploded=!1,v.section=!v.section,v.section&&(v.target=0),v.cable?(Tt(v.section?"The cut end, square on: every layer in section.":""),fs()):(v.section&&_g(),Tt(v.section?"Cut through: slide the bar to move the cut. Hatched faces are where it\u2019s sliced. An illustration: the insides are simplified.":"")),St()}function _g(){let n=Gi(G.yaw,G.pitch)[2],e=[n.x,n.y,n.z][v.cutAxis];v.cutSide=e<=0?1:-1}function NS(){v.cutAxis=v.cutAxis===2?0:v.cutAxis===0?1:2,ga("corner"),_g(),v.cutAxis===0&&Us(v.cutSide<0?-128:128,G.pitch),v.cutAxis===1&&Us(G.yaw,52),St()}function DS(){let n=v.section&&!!v.kit;if($c(n),!n)return;let e=v.kit.unit,t=Mn(v.cutAxis===0?v.cutSide:0,v.cutAxis===1?v.cutSide:0,v.cutAxis===2?v.cutSide:0),i=e.half.getComponent(v.cutAxis);as.setFromNormalAndCoplanarPoint(t.clone().negate(),e.at.clone().addScaledVector(t,i*1.001+(-i*.98-i*1.001)*v.cutAt))}function No(n){v.full=n,document.body.classList.toggle("full",n),n?document.documentElement.requestFullscreen?.().catch(()=>{}):document.fullscreenElement&&document.exitFullscreen(),St()}function vg(){v.labels?!v.all&&v.kit?v.all=!0:v.labels=v.all=!1:(v.labels=!0,v.all=!1),Gn()}function US(n,e){let t=ae("tip"),i=v.hover;if(i<0||Ln){t.hidden=!0;return}let s=ur(),r=_a(i),a;if(v.alone!==null||v.exploded||v.section&&v.kit)a="click to read about it";else if(v.cable)a=i>=ei()?"":i>=s?"click to strip":"click to put back";else{let o=v.kit.parts[i];a=o.step?v.kit.isOff(i)?"click to put back":o.step===s+1?`click: ${Pn(hr(o.step).Title)}`:`later: step ${o.step}`:""}ut(t,A("span",{},r),a&&A("em",{},`(${a})`)),t.hidden=!1,t.style.transform=`translate(${Math.max(4,Math.min(G.w-t.offsetWidth-6,n+16))}px,${Math.min(G.h-34,e+16)}px)`}function FS(){let n=[];if(v.cable){let f=v.cable,[,u,m]=Gi(bi.yaw,bi.pitch),p=u.clone().multiplyScalar(.75).addScaledVector(m,-.66);f.spec.Layers.forEach((x,d)=>{if(Io(d)==="hidden")return;let g=Jt(!v.section&&(v.current>.5||f.exploded)&&f.onSurface(d,p)||f.onFace(d));if(!ct.inside(g))return;let S=v.measure&&!Ne()&&x.Kind!=="Conductor"&&x.Kind!=="Filler"?`${ls(x.To-x.From)} mm`:"";n.push({i:d,p:g,text:[`${d+1}`,x.Name,S]})})}else{let f=v.kit,u=ur(),m=v.hover>=0?f.parts[v.hover].group:v.focus>=0?f.parts[v.focus].group:null,p=[];for(let d of f.leaders){let g=f.parts[d.i];if(!f.visible(g))continue;let S=Jt(f.centre(d.i));ct.inside(S)&&p.push({i:d.i,p:S,text:[`${d.number}`,g.group+(d.n>1?` (x${d.n})`:""),""],score:g.group===m?3e3:g.step===u+1?2e3:g.step===u&&u>0?1e3:(g.scenery?.1:1)*g.bulk})}let x=v.all?p.length:Math.min(Ne()?5:8,Math.max(3,Math.floor((G.h-40)/30)));ph=Math.max(0,p.length-x),n.push(...p.sort((d,g)=>g.score-d.score).slice(0,x))}if(!n.length)return;for(let f of n)f.w=Fs(f.text[0])+Fs(f.text[1])+(f.text[2]?Fs(f.text[2])+8:0)+24;let e=Math.max(...n.map(f=>f.w)),t=v.cable&&v.cable.R/dh(),i=(f,u,m)=>ct.tag("l"+f.i,u,m,"label"+(mh(f.i)?" lit":""),f.text,()=>OS(f.i)),s=(f,u)=>{ct.line(f.p,u,mh(f.i)?"lead lit":null),ct.dot(f.p,mh(f.i)?"dot lit":"dot")};if(Hd=e+40,v.cable&&!v.section&&(v.current>.5||v.cable.exploded)){if(Ne()){let f=n.sort((d,g)=>d.p.x-g.p.x),u=t*(v.cable.exploded?2.5:1.6)+14,m=Math.min(27,Math.max(20,(G.h-60-Math.max(...f.map(d=>d.p.y))-u)/f.length)),p=-1e9,x=-1e9;for(let d of f){p=Math.max(d.p.y+u,p+m);let g=x=Math.max(d.p.x,x+7),S=Math.min(Math.max(4,G.w-d.w-4),Math.max(4,g-d.w)),C=Math.min(p,G.h-m);s(d,{x:Math.min(S+d.w,Math.max(S,g-.5)),y:C}),i(d,S,C)}}else{let f=n.sort((S,C)=>C.p.x-S.p.x),u=t+22,m=Math.min(28,Math.max(21,(Math.min(...f.map(S=>S.p.y))-u-100)/f.length)),p=1e9,x=1e9,d=0,g=f[0].p.x;for(let S of f){p=Math.min(S.p.y-u,p-m);let C=x=Math.min(S.p.x,x-8);d=Math.max(d,C+S.w-g);let w=Math.min(Math.max(4,G.w-S.w-6),Math.max(4,C)),R=Math.max(p,96);s(S,{x:Math.min(w+S.w,Math.max(w,C+.5)),y:R+m-4}),i(S,w,R)}Hd=Math.max(0,d)+12}return}let r,a=!1,o=-1;if(v.kit){let f=v.kit.boundsNow(),u=1e9,m=-1e9;for(let p=0;p<8;p++){let x=Jt(Mn(p&1?f.max.x:f.min.x,p&2?f.max.y:f.min.y,p&4?f.max.z:f.min.z));u=Math.min(u,x.x),m=Math.max(m,x.x)}r=m+24,r+e>G.w-8&&(u-24-e>8?(r=u-24-e,a=!0):r=G.w-e-8)}else{let f=Math.max(...n.map(u=>u.p.x));for(let u=0;u<8;u++)f=Math.max(f,Jt(Mn(0,v.cable.R*Math.sin(u*Math.PI/4),v.cable.R*Math.cos(u*Math.PI/4))).x);r=Math.min(G.w-e-10,Math.max(10,f+24)),a=r<f+10,a&&(r=10),Ne()&&v.section&&(a=!1,r=Math.max(10,G.w/2-e/2),o=Jt(Mn(0,-v.cable.R,0)).y+16)}let l=Math.min(v.all||o>0?24:28,(G.h-40)/n.length),c=o>0?n.sort((f,u)=>f.i-u.i):n.sort((f,u)=>f.p.y-u.p.y),h=Math.min(G.h-c.length*l-10,Math.max(Ne()?10:50,c.reduce((f,u)=>f+u.p.y,0)/c.length-c.length*l/2));o>0&&(h=Math.min(o,G.h-c.length*l-6)),c.forEach((f,u)=>{let m=h+u*l+1;o>0?ct.tag("b"+f.i,f.p.x-10,f.p.y-10,"badge"+(mh(f.i)?" lit":""),`${f.i+1}`):s(f,{x:a?r+f.w:r,y:m+l/2-1}),i(f,r,m)}),v.kit&&ph&&ct.tag("more",Math.min(G.w-240,r),h+c.length*l+4,"more",Ln?`+${ph} more: tap a part to name it`:`+${ph} more: point at a part, or L for all`)}function OS(n){v.focus=v.focus===n?-1:n,St(),fg(),ot()}function BS(){let[n,e,t]=Gi(bi.yaw,bi.pitch),i={x:44,y:G.h-44},s=!!v.cable;ct.svg(`<circle class="gz" cx="${i.x}" cy="${i.y}" r="36"/>`);let r=[[Mn(-1,0,0),"X","#e0615c",s?"front":"side"],[Mn(0,1,0),"Y","#73c76b","top"],[Mn(0,0,1),"Z","#5c99f2",s?"side":"front"]].map(([a,o,l,c])=>({x:a.dot(n),y:a.dot(e),z:a.dot(t),n:o,col:l,v:c})).sort((a,o)=>o.z-a.z);for(let a of r){let o={x:i.x+a.x*25,y:i.y-a.y*25};ct.svg(`<path d="M${i.x} ${i.y}L${o.x} ${o.y}" stroke="${a.col}" stroke-width="2" opacity="${a.z>0?.6:1}"/>`);let l=ct.tag("gz"+a.n,o.x-9,o.y-9,"axis"+(a.z>0?" far":""),a.n,()=>ds(a.v));l.style.background=a.col,l.title={front:s?"Cut end, square on":"Front view",side:"Side view",top:"Top view"}[a.v],l.setAttribute("aria-label",l.title)}}function kS(){let n=dh(),e=n*(Ne()?80:120),t=10**Math.floor(Math.log10(e)),i=e/t>=5?5*t:e/t>=2?2*t:t,s=G.w-18,r=s-i/n,a=G.h-18,o=(r+s)/2;ct.svg(`<path class="ink" d="M${r} ${a}H${s}M${r} ${a-7}V${a+1}M${s} ${a-7}V${a+1}M${o} ${a-4}V${a+1}"/>`);let l=(G.ortho?"":"\u2248 ")+eg(i);ct.tag("scale",o-Fs(l,'12px "Roboto Mono", monospace')/2-2,a-27,"mono",l);let c=v.cable;if(!c||c.exploded||Io(0)==="hidden"||Math.abs(v.current-v.target)>.01)return;let[,h,f]=Gi(bi.yaw,bi.pitch),u=Mn(1,0,0).cross(f),m=u.length()<.25;m?u.copy(h):u.normalize();let p=Mn(m?0:-c.endOf(0)+Math.min(.03,Math.max(.012,c.R*1.2)),0,0),x=Jt(p.clone().addScaledVector(u,c.R)),d=Jt(p.clone().addScaledVector(u,-c.R));if(!x.front||!d.front)return;x.y>d.y&&([x,d]=[d,x]);let g=`\xD8 ${ls(c.data.outerR*2)} mm`,S=(D,P)=>{let O=Math.hypot(P.x-D.x,P.y-D.y)||1,B=(P.x-D.x)/O,U=(P.y-D.y)/O,V=(X,K)=>`M${X.x} ${X.y}l${K*B*8-U*3.5} ${K*U*8+B*3.5}M${X.x} ${X.y}l${K*B*8+U*3.5} ${K*U*8-B*3.5}`;return`M${D.x} ${D.y}L${P.x} ${P.y}`+V(D,1)+V(P,-1)};if(m){let D=Math.max(24,Math.hypot(d.x-x.x,d.y-x.y)/2+26),P={x:x.x-D,y:x.y},O={x:d.x-D,y:d.y};ct.svg(`<path class="ink thin" d="M${x.x} ${x.y}H${P.x-6}M${d.x} ${d.y}H${O.x-6}"/><path class="ink" d="${S(P,O)}"/>`),ct.tag("od",P.x-Fs(g,'12px "Roboto Mono", monospace')-14,(P.y+O.y)/2-9,"mono",g);return}let C=v.current>.5&&!Ne(),w=C?d:x,R=C?x:d,b=Math.hypot(w.x-R.x,w.y-R.y)||1,_=(w.x-R.x)/b,E=(w.y-R.y)/b;ct.svg(`<path class="ink" d="${S(x,d)}M${w.x} ${w.y}l${_*18} ${E*18}"/>`),ct.tag("od",w.x+_*30-Fs(g,'12px "Roboto Mono", monospace')/2,w.y+E*30-9,"mono",g)}function St(){document.body.classList.toggle("nolist",!v.list||v.full),document.body.classList.toggle("noinfo",!v.info||v.full||Ne()&&v.list),document.body.classList.toggle("narrow",Ne()),zS(),lr(),Yd(),Gn(),va(),ot()}function zS(){if(!Ne()||v.full){ae("head").replaceChildren();return}ut(ae("head"),A("button.square",{"aria-label":"Previous item",onclick:()=>Co(-1)},Ke("back")),A("strong.name",{},os(v.id)),A("button.square",{"aria-label":"Next item",onclick:()=>Co(1)},Ke("shut")),A("button"+(v.list?".main":""),{"aria-expanded":v.list,onclick:()=>{v.list=!v.list,v.list&&(v.info=!1),St()}},"List"),A("button"+(v.info?".main":""),{"aria-expanded":v.info,onclick:()=>{v.info=!v.info,v.info&&(v.list=!1),St()}},"Info"))}function va(){let n=ur(),e=ei(),t=Ne(),i=v.ready?n>=e?v.cable?"All stripped":"Fully apart":v.cable?t?`Strip layer ${n+1} of ${e}`:`Strip the ${Pn(v.cable.spec.Layers[n].Name)}`:t?`Next: step ${n+1} of ${e}`:`Step ${n+1}: ${hr(n+1).Title}`:"\u2026",s=v.ready?v.cable?n?`Stripped: ${n} of ${e} layers, each stepped back to show the one beneath.`:"A clean cut: the cross-section shows every layer.":n?`Step ${n} of ${e}.`:"Assembled, as fitted.":"";ut(ae("foot"),!v.full&&A("p.say",{role:"status"},v.message||s),A("div.prog",{role:"img","aria-label":`${n} of ${e} steps`},Array.from({length:e},(r,a)=>A("i"+(a<n?".done":a===n?".now":"")))),A("div.row",{},A("button",{"data-k":"back",disabled:n<=0,onclick:()=>{v.playing=!1,ma(-1)}},Ke("back"),"Put back"),A("button.main.grow",{"data-k":"next",disabled:n>=e,onclick:()=>{v.playing=!1,ma(1)}},A("span",{},i),Ke("shut")),A("button"+(v.playing?".main":""),{"data-k":"play",onclick:mg},v.playing?"Pause":n>=e&&e?"Play back":"Play"),!t&&!v.full&&A("button",{"data-k":"panels",onclick:Mg},v.list||v.info?"Hide panels":"Show panels")),!t&&!v.full&&A("p.hint",{},Ln?"Drag to turn it, pinch to zoom, two fingers to move it. Tap a layer or part.":"Drag to turn \xB7 right-drag to move \xB7 wheel to zoom.   Keys: WASD, Q/E, Space, Tab, 1-9, J journey, K compare, Y earthing, Z faults, G learning, / search"))}function Mg(){Ne()?(v.info=!v.info,v.list=!1):v.list=v.info=!(v.list||v.info),St()}function Gn(){let n=Ne(),e=VS();n&&!v.tools&&(e=e.filter(s=>["labels","reset","expand","shrink"].includes(s.i))),n&&e.unshift({i:"tools",n:v.tools?"Fewer tools":"More tools",act:()=>{v.tools=!v.tools,Gn()},on:v.tools}),ut(ae("bar"),e.map(s=>A("button.tool"+(s.on?".on":"")+(s.gap&&!n?".gap":""),{"data-k":"t"+s.i,"data-tip":s.n+(s.k&&!Ln?`  (${s.k})`:""),"aria-label":s.n,"aria-pressed":s.on===void 0?null:!!s.on,onclick:()=>{s.act(),Ln&&s.k&&(Tt(s.n+"."),va())}},Ke(s.i))));let t=gg();ut(ae("modes"),RS.map((s,r)=>A("button"+(r===t?".on":""),{"data-k":"m"+r,"aria-pressed":r===t,onclick:()=>pa(r)},s)));let i=[];if(v.section&&v.kit&&i.push(A("div.cut",{},A("button.chip",{"data-k":"cut",onclick:NS},["From the side","From above","From the front"][v.cutAxis]),A("input",{type:"range",min:0,max:1,step:.002,value:v.cutAt,"aria-label":"How deep the cut is",oninput:s=>{v.cutAt=+s.target.value,ot()}}))),v.ready&&(v.focus>=0||xh())){let s=v.focus,r=s>=0?xa(s):null,a=v.looks.get(r),o=(l,c,h,f,u)=>A("button.tool"+(f?".on":""),{"data-k":"s"+l,"data-tip":c+(h&&!Ln?`  (${h})`:""),"aria-label":c,onclick:u},Ke(l));i.push(A("div.sel",{},A("span",{},s>=0?_a(s):v.alone!==null?`${v.cable?v.cable.spec.Layers[v.alone].Name:v.alone} only`:`${v.looks.size} ${v.looks.size===1?"change":"changes"}: hidden or see-through`),s>=0&&[o("isolate",v.alone===r?"Show the rest too":"Show only this","I",v.alone===r,()=>qd(s)),o("ghost",a==="ghost"?"Make it solid":"Make it see-through","T",a==="ghost",()=>cr(s,"ghost")),o(a==="hidden"?"hidden":"eye",a==="hidden"?"Show it":"Hide it","N",a==="hidden",()=>cr(s,"hidden")),o("clear","Let go of it","",!1,()=>{v.focus=-1,St()})],xh()&&A("button.chip.on",{"data-k":"all",onclick:vh},"Show all")))}ut(ae("pickbar"),i),ot()}function ag(n,e,t,i,s,r){let a=v.ready?xa(n):null,o=v.ready?Io(a):"shown";return A("div.comp"+(s?".on":"")+(r?".off":""),{},A("div.comprow",{},A("button.comppick",{"data-k":"o"+n,"aria-expanded":s,onclick:()=>{v.focus=s?-1:n,St()}},A("i.swatch",{style:`background:${i}`}),A("span",{},e),A("small",{},t)),A("button.eye"+(o!=="shown"?".lit":""),{"data-k":"e"+n,"aria-label":(o==="hidden"?"Show ":"Hide ")+e,onclick:()=>cr(n,o==="shown"||v.alone!==null?"hidden":o)},Ke(o==="hidden"?"hidden":o==="ghost"?"ghost":"eye"))),s&&[A("p",{},v.cable?v.cable.spec.Layers[n].About:v.kit.parts[n].about),A("div.chips",{},A("button.chip"+(v.alone===a?".on":""),{onclick:()=>qd(n)},v.alone===a?"Show the rest":"Only this"),A("button.chip"+(v.looks.get(a)==="ghost"?".on":""),{onclick:()=>cr(n,"ghost")},"See-through"),A("button.chip"+(v.looks.get(a)==="hidden"?".on":""),{onclick:()=>cr(n,"hidden")},v.looks.get(a)==="hidden"?"Show":"Hide"),A("button.chip",{disabled:!xh(),onclick:vh},"Show all"))])}function Sg(n){let e=Po.all(),t=e.includes(n);Po.put(t?e.filter(i=>i!==n):[...e,n]),n===v.id&&(Tt(t?"Taken out of your favourites.":"Added to your favourites, at the top of the list."),va()),lr(),Yd()}function Yd(){let n=ae("right");if(!v.info||v.full){n.replaceChildren();return}let e=v.id,t=re.cable[e],i=t?t.spec:re.item[e],s=re.entry[e],r=ra(e),a=Po.all().includes(e),o=i.Era,l=o.indexOf(":"),c=o==="Current"?"":l>0&&/^(Current|Legacy)/.test(o)?o.slice(l+1).trim():o,h=ur(),f=[A("p.path",{},`${r.Category} / ${r.Name}`),A("div.titlerow",{},A("h1",{},i.Name),A("button.square.ghost",{"data-k":"star","aria-pressed":a,"aria-label":a?"Take out of favourites":"Add to favourites",onclick:()=>Sg(e)},Ke(a?"starOn":"star",a?"gold":""))),A("div.tags",{},A("span.tag"+(s.Legacy?".legacy":".current"),{},s.Legacy?"Legacy":"Current"),s.Voltage&4?A("span.tag",{},"33 kV"):null,s.Voltage&2?A("span.tag",{},"11 kV"):null,s.Voltage&1?A("span.tag",{},"LV"):null),c&&A("p.era",{},c[0].toUpperCase()+c.slice(1)),A("p.lead1",{},i.Summary)];if(t){let m=[...t.specs];m.splice(1,0,["Standard",i.Standard]),f.push(A("a.btn",{href:"#/compare/with/"+e},"Compare with another cable"),rg(m,"Typical dimensions, as the model is drawn; they vary between makers."),Wi("Where you\u2019ll find it",null,gh(i.Where)),Wi("How to identify it",null,gh(i.Identify)),Wi("Construction",i.Layers.length,A("p.small",{},`From the outside in. ${Qn()} one to read about it and light it up; ${Qn().toLowerCase()} it on the cable to strip it.`),i.Layers.map((p,x)=>{let d=x<h&&x<i.Layers.length-1;return ag(x,`${x+1}.  ${p.Name}`,d?"stripped":p.Kind==="Conductor"||p.Kind==="Filler"?"":`${ls(p.To-p.From)} mm`,jc(p.CoreColours?p.CoreColours[0]:p.Colour),x===v.focus,d)})))}else if(f.push(rg(s.Specs,"Typical values; they vary between makers and network operators."),Wi("Where you\u2019ll find it",null,gh(i.Where)),Wi("How to identify it",null,gh(i.Identify))),v.kit&&v.ready){let m=v.kit,p=v.focus>=0?m.parts[v.focus]:null;f.push(Wi("Exploded view, stage by stage",m.count,A("p.small",{},`${Qn()} a stage to read it and light up its parts.`),m.steps.map((x,d)=>{let g=d+1,S=p&&p.step===g;return A("div.pick"+(S?".on":""),{},A("button",{"data-k":"g"+g,"aria-expanded":!!S,onclick:()=>{v.focus=S?-1:m.parts.findIndex(C=>C.step===g),St()}},A("b.mark",{},`${g}`),A("span",{},x.Title),A("small",{},g<=h?"done":g===h+1?"next":"")),S&&A("p",{},x.Detail))})),Wi("Parts",m.leaders.length,A("p.small",{},`${Qn()} one to read about it and light it up; ${Qn().toLowerCase()} it on the model to take it off.`),m.leaders.map(x=>{let d=m.parts[x.i],g=d.step>0&&d.step<=h;return ag(x.i,`${x.number}.  ${d.group}`+(x.n>1?` (x${x.n})`:""),g?"off":d.step?`stage ${d.step}`:"stays",Qc(d.meshes[0].userData.base.userData.finish.colour),!!p&&p.group===d.group,g)})))}s.Related.length&&f.push(Wi("Related",s.Related.length,s.Related.map(m=>A("a.related",{href:yt(m)},Ke(Kc(m)),A("span",{},os(m),A("small",{},sa[m]?"Guide":ra(m).Name)),Ke("shut","end"))))),s.References.length&&f.push(Wi("Technical references",s.References.length,s.References.map(m=>re.references.find(p=>p.Code===m)).filter(Boolean).map(m=>A("div.ref",{},A("strong",{},m.Code),A("span",{},m.Title),m.Note&&A("small",{},m.Note),m.Url&&A("a",{href:m.Url,target:"_blank",rel:"noopener"},"Open in a new tab"))),A("p.note",{},"Titles checked against public listings in December 2026. Standards are revised: check the current issue before relying on one.")));let u=n.dataset.id===e;n.dataset.id=e,ut(n,A("div.scroll",{"data-scroll":"info",tabindex:-1},f)),u||(n.firstChild.scrollTop=0)}function Gd(){lg||=Object.fromEntries(re.order.map(t=>{let i=re.cable[t]?.spec,s=i||re.item[t],r=re.entry[t],a=ra(t).Name;return[t,[Do(s.Name,s.Short,a,i?.Standard,r.Words,r.References.join(" ")),Do(s.Summary,s.Where,s.Identify,i?i.Layers.map(o=>o.Name).join(" "):s.Rating)]]}));let n=[],e=[];for(let t of re.order){let i=re.entry[t];if(Dt.volt&&!(i.Voltage&Dt.volt)||Dt.age&&!!i.Legacy!=(Dt.age===2))continue;let[s,r]=lg[t];_h(s,Dt.q)?n.push(t):_h(s+r,Dt.q)&&e.push(t)}return Dt.q&&n.sort((t,i)=>og(os(t),re.cable[t]?.spec.Name,Dt.q)-og(os(i),re.cable[i]?.spec.Name,Dt.q)),[n,e]}function Co(n){let e=re.order;if(Eg()){let i=Gd().flat();i.length&&(e=i)}let t=e.indexOf(v.id);Mt(yt(e[t<0?0:(t+n+e.length)%e.length]))}function Wd(n){let e=n===v.id,t=Po.all().includes(n);return A("div.item"+(e?".on":""),{},A("a",{href:yt(n),"data-k":"i"+n,"aria-current":e?"page":null,onclick:()=>{Ne()&&(v.list=!1,e&&St())}},Ke(Kc(n)),A("span",{},os(n))),A("button.fav"+(t?".set":""),{"aria-label":`${t?"Take":"Add"} ${os(n)} ${t?"out of":"to"} favourites`,onclick:()=>Sg(n)},Ke(t?"starOn":"star",t?"gold":"")))}function lr(){let n=ae("left");if(!v.list||v.full){n.replaceChildren();return}if(!n.firstChild){let s=A("input",{id:"search",type:"search",placeholder:"Search equipment","aria-label":"Search equipment",autocomplete:"off",value:Dt.q,oninput:r=>{Dt.q=r.target.value,lr(),n.querySelector("[data-scroll]").scrollTop=0},onkeydown:r=>{if(r.key==="Enter"&&Dt.q.trim()){let a=Gd().flat()[0];a&&(r.target.blur(),Ne()&&(v.list=!1),Mt(yt(a)))}r.key==="Escape"&&Dt.q&&(r.stopPropagation(),r.target.value=Dt.q="",lr())}});n.append(A("div.brand",{},"Network Anatomy"),A("label.search",{},Ke("search"),s),A("div.chips.filters"),A("div.scroll",{"data-scroll":"list",tabindex:-1}),A("footer",{},A("p",{},"\xA9 2026 James Procter. For education only; not affiliated with any manufacturer or DNO."),A("button",{onclick:GS},"About this app")))}ut(n.querySelector(".filters"),[["LV","volt",1],["11 kV","volt",2],["33 kV","volt",4],["Current","age",1],["Legacy","age",2]].map(([s,r,a])=>A("button.chip"+(Dt[r]===a?".on":""),{"data-k":"f"+s,"aria-pressed":Dt[r]===a,onclick:()=>{Dt[r]=Dt[r]===a?0:a,lr()}},s)));let e=n.querySelector(".scroll"),t=e.scrollTop,i=[];if(Eg()){let[s,r]=Gd(),a=s.length+r.length;i.push(A("div.found",{},A("span",{role:"status"},a===0?"Nothing matches":a===1?"1 item":`${a} items`),A("button.link",{onclick:()=>{Object.assign(Dt,{q:"",volt:0,age:0}),ae("search").value="",lr()}},"Show all")),a===0&&A("p.small",{},"Try fewer or shorter words, or take a filter off."),s.map(Wd),r.length>0&&s.length>0&&A("h2.mention",{},"Mentioned in"),r.map(Wd))}else{let s=Po.all(),r=Bd.all().filter(a=>a!==v.id);s.length&&i.push(Fd("Favourites","starOn",s)),r.length&&i.push(Fd("Recently viewed","clock",r)),i.push(Od("Guides",["@learn","@tour","@earthing","@faults","@compare","@electricity"].map(a=>cg(a))));for(let a of new Set(re.groups.map(o=>o.Category)))i.push(Od(a,re.groups.filter(o=>o.Category===a).map(o=>Fd(o.Name,o.Kind,o.Ids))));i.push(Od("Earthing systems",cg("@earthing","TN-S, TN-C-S and TT")))}ut(e,i),e.scrollTop=t}function GS(){let n=ae("dialog");n.className="about",n.replaceChildren(A("h1",{},"Network Anatomy"),A("p.lead1",{},"Application created by James Procter \xA9 2026"),A("p",{},re.disclaimer),A("p.small",{},"The 3D models and descriptions were made for this app from publicly available information; no manufacturer\u2019s drawings, models, images or marks are reproduced. It describes equipment so it can be recognised; it isn\u2019t a working procedure."),A("p.small",{},"Set in Inter (SIL Open Font License 1.1) and Roboto Mono (Apache License 2.0). Drawn with three.js (MIT licence)."),A("form",{method:"dialog"},A("button.main",{},"Close"))),n.showModal()}function WS(n,e){if(n==="Escape")return ae("dialog").open?ae("dialog").close():v.full?No(!1):Ne()&&(v.list||v.info)?(v.list=v.info=!1,St()):v.focus>=0&&(v.focus=-1,St()),!0;let t={" ":()=>{v.playing=!1,ma(1)},Enter:()=>{v.playing=!1,ma(1)},Backspace:()=>{v.playing=!1,ma(-1)},PageDown:()=>Co(1),PageUp:()=>Co(-1),"/":()=>{v.list=!0,Ne()&&(v.info=!1),St(),ae("search").focus()},c:xg,l:vg,r:()=>{fs(),Gn()},f:da,1:()=>ds("corner"),2:()=>ds("front"),3:()=>ds("side"),4:()=>ds("top"),o:()=>{G.ortho=!G.ortho,Gn()},m:()=>{v.measure=!v.measure,Gn()},x:pg,b:()=>{Lo(!hs),Gn()},v:()=>No(!v.full),5:()=>pa(0),6:()=>pa(1),7:()=>pa(2),8:()=>pa(3),9:()=>pa(4),i:()=>qd(Ud()),t:()=>cr(Ud(),"ghost"),n:()=>cr(Ud(),"hidden"),u:vh,p:mg,h:Mg,j:()=>Mt("#/tour"),k:()=>Mt(v.cable?"#/compare/with/"+v.id:"#/compare"),y:()=>Mt("#/earthing"),z:()=>Mt("#/faults"),g:()=>Mt("#/learn"),Tab:()=>{if(document.activeElement&&document.activeElement!==document.body)return!1;Co(e.shiftKey?-1:1)}}[n];return t&&v.ready?t()!==!1:!1}var ES,TS,Po,Bd,kd,AS,Mn,RS,v,fh,tg,Nd,Dt,zd,Vd,Dd,hg,ei,ur,hr,PS,IS,Xd,xa,_a,Tt,fg,Io,xh,Ud,gg,ng,Hd,ph,yg,ig,mh,VS,sg,HS,Wi,gh,rg,Do,bg,wg,_h,og,lg,Eg,Tg,Fd,Od,cg,dr=Vt(()=>{Cn();Hn();sh();ah();Os();Is();Vi();ps();ES="NetworkAnatomy.Favourites",TS="NetworkAnatomy.Recent",Po=md(ES),Bd=md(TS),kd=n=>Math.min(1,Math.max(0,n)),AS=n=>(n=kd(n),n*n*(3-2*n)),Mn=(n,e,t)=>new N(n,e,t),RS=["Realistic","Annotated","Exploded","Blueprint","Section"],v={id:null,cable:null,kit:null,target:0,current:0,focus:-1,hover:-1,labels:!0,all:!1,measure:!0,section:!1,exploded:!1,spread:0,alone:null,looks:new Map,playing:!1,dir:1,still:0,message:"",cutAxis:2,cutAt:.45,cutSide:1,list:!Ne(),info:!Ne(),full:!1,tools:!1,ready:!1},fh=Ne(),tg=!1,Nd=0,Dt={q:"",volt:0,age:0},zd=new Set,Vd=new Set,Dd=new Set,hg=()=>v.id,ei=()=>v.cable?v.cable.n-1:v.kit?v.kit.count:0,ur=()=>Math.round(v.target),hr=n=>v.kit.steps[n-1];PS=()=>v.cable?`${Qn()} the ${Pn(v.cable.spec.Layers[0].Name)} to strip it, then each layer in turn. ${Qn()} a stripped layer to put it back.`:`Step 1: ${hr(1).Title}. ${Qn()} the ${IS(1).map(Pn).join(" and ")} to do it. Loose parts go in the tray beside it; ${Qn().toLowerCase()} one to put it back.`,IS=n=>{let e=new Map;for(let t of v.kit.parts)t.step===n&&e.set(t.group,(e.get(t.group)||0)+1);return[...e].map(([t,i])=>i>1?`${t} (x${i})`:t)},Xd=n=>{let e=hr(n);return e?`Step ${n}: ${e.Title}. ${e.Detail}`+(n<ei()?"":"  That\u2019s it fully apart."):""};xa=n=>v.cable?n:v.kit.parts[n].group,_a=n=>v.cable?v.cable.spec.Layers[n].Name:v.kit.parts[n].group,Tt=n=>{v.message=n};fg=()=>ae("right").querySelector(".comp.on")?.scrollIntoView({block:"nearest",behavior:Bt.matches?"auto":"smooth"});Io=n=>v.alone!==null?n===v.alone?"shown":"hidden":v.looks.get(n)||"shown",xh=()=>v.alone!==null||v.looks.size>0;Ud=()=>{let n=v.hover>=0?v.hover:v.focus;return n<0&&(Tt(`Point at or pick a ${v.cable?"layer":"part"} first.`),va()),n},gg=()=>v.section?4:v.exploded||v.kit&&ei()>0&&v.target>ei()-.5?2:hs?3:v.labels?1:0,ng=!1;addEventListener("fullscreenchange",()=>{!document.fullscreenElement&&v.full&&No(!1)});Hd=170,ph=0,yg={key:WS,modal:()=>ae("dialog").open,turned:()=>HS(),leave(){v.playing=!1,v.full&&No(!1),$c(!1),v.section=v.exploded=!1,Lo(!1),v.cable?.setExploded(!1),(v.cable||v.kit)?.root.removeFromParent(),ae("bar").replaceChildren(),ae("modes").replaceChildren(),ae("pickbar").replaceChildren(),ae("tip").hidden=!0},frame(){let n=v.cable,e=v.kit;if(n){if(v.section)return{at:Mn(0,0,0),half:Mn(25e-5,n.R,n.R)};let i=v.exploded?n.explodedLength:kd(v.target)*(n.n-1)*n.step+Math.min(.16,Math.max(.07,n.R*6));return{at:Mn(i/2,0,0),half:Mn(i/2,n.R,n.R)}}if(!e)return{at:Mn(0,0,0),half:Mn(.1,.1,.1)};if(v.alone!==null)return Nm(e.boundsOf(v.alone));let t=kd(v.target/2);return{at:e.unit.at.clone().lerp(e.frame.at,t),half:e.unit.half.clone().lerp(e.frame.half,t)}},insets(){let n=Ne(),e=n?14:34,t=n?26:56,i=n?54:96;return v.section&&v.kit&&(t+=n?0:40),n&&v.section&&v.labels&&v.cable&&(t=30+v.cable.n*24),{top:i,foot:t,left:e+(v.cable&&v.measure&&(v.section||G.standard==="front")?56:0),right:e+(v.labels&&!n?Math.min(Hd,G.w*.45):0)}},shown(){let n=yg.frame();if(v.cable)n.half.y=v.cable.R*1.05;else if(v.kit){let e=n.at.y+n.half.y,t=Math.min(v.kit.foot,e-.01);n.at.y=(e+t)/2,n.half.y=(e-t)/2}return n},tick(n){if(fh!==Ne()&&(fh=Ne(),v.list=v.info=!fh,v.labels=!fh,St()),!v.ready)return!1;let e=!1;if(v.playing&&(e=!0,v.still>=(v.dir<0?.35:Math.min(5,Math.max(1.2,v.message.length*.035)))&&!v.cable?.exploded)){let s=ur();(v.dir>0?s>=ei():s<=0)?(v.playing=!1,va()):(ma(v.dir),v.still=0)}v.current!==v.target?(v.current=Bt.matches?v.target:yi(v.current,v.target,n*Math.max(1.15,Math.abs(v.target-v.current)*1.2)),dg(),e=!0,v.still=0):v.still+=n;let t=v.cable;if(t&&(v.exploded||t.exploded)&&(v.exploded&&!t.exploded&&v.current<.01&&(t.setExploded(!0),v.spread=0),t.exploded)){let s=v.exploded?1:0;v.spread!==s&&(v.spread=Bt.matches?s:yi(v.spread,s,n/.9),t.setSpread(AS(v.spread)),e=!0),!v.exploded&&v.spread<=0&&(t.setExploded(!1),Wn(),e=!0)}DS();let i=v.hover>=0?v.hover:v.focus;return t?t.light(i):v.kit.light(i>=0?v.kit.parts[i].group:null),e},press(n,e){Ne()&&(v.list||v.info)||LS(ig(n,e))},hover(n,e){let t=n<0||v.still<.15?-1:ig(n,e),i=v.hover;return v.hover=t,US(n,e),t!==i},over(){v.ready&&(v.measure&&kS(),BS(),v.labels&&!(v.cable&&(Math.abs(v.current-v.target)>.02||v.cable.exploded&&v.spread!==(v.exploded?1:0)))&&FS())}},ig=(n,e)=>v.ready?(v.cable||v.kit).pick(or(n,e)):-1;mh=n=>n===v.hover||n===v.focus||v.kit&&v.focus>=0&&v.kit.parts[v.focus].group===v.kit.parts[n].group;VS=()=>{let n=v.cable,e=v.target>.5,t=(i,s,r,a,o,l)=>({i,n:s,k:r,act:a,on:o,gap:l});return[t("zoomIn","Zoom in","E",()=>fa(.78)),t("zoomOut","Zoom out","Q",()=>fa(1.28)),t("fit","Fit to view","F",da),t("reset","Reset the camera","R",()=>{fs(),Gn()}),t("corner","Three-quarter view","1",()=>ds("corner"),G.standard==="corner"&&!(v.section&&n),1),t("front",n?"Cut end, square on":"Front view","2",()=>ds("front"),G.standard==="front"&&!(v.section&&n)),t("side","Side view","3",()=>ds("side"),G.standard==="side"),t("top","Top view","4",()=>ds("top"),G.standard==="top"),t(G.ortho?"ortho":"persp",G.ortho?"Orthographic: switch to perspective":"Perspective: switch to orthographic","O",()=>{G.ortho=!G.ortho,Gn()},G.ortho),t("labels",v.labels?v.kit&&!v.all?"Labels: key parts":"Labels: all":"Labels: off","L",vg,v.labels,1),t("measure","Scale and dimensions","M",()=>{v.measure=!v.measure,Gn()},v.measure),t("explode",e?"Put it all back together":n?"Strip every layer":"Take it fully apart","X",pg,e),xh()&&t("eye","Show everything","U",vh),t("blueprint",hs?"Leave the blueprint":"Draw this as a blueprint","B",()=>{Lo(!hs),Gn()},hs,1),t(v.full?"shrink":"expand",v.full?"Leave full screen":"Full screen","V",()=>No(!v.full),v.full)].filter(Boolean)};HS=()=>{sg!==G.standard&&(sg=G.standard,Gn())},Wi=(n,e,...t)=>{let i=!Dd.has(n);return A("section",{},A("button.sechead",{"data-k":"h"+n,"aria-expanded":i,onclick:()=>{i?Dd.add(n):Dd.delete(n),Yd()}},A("span",{},n),e!==null&&A("small",{},`${e}`),Ke(i?"open":"shut","end")),i&&t)},gh=n=>A("p.cardtext",{},n),rg=(n,e)=>Wi("Specification",null,A("dl.spec",{},n.map(([t,i])=>[A("dt",{},t),A("dd",{},i)])),A("p.note",{},e));Do=(...n)=>{let e=n.filter(Boolean).join(" ").toLowerCase().replaceAll("\xB2","2").replaceAll("\xD7","x"),t=i=>i.replace(/[^\p{L}\p{N}.]/gu," ");return" "+t(e)+" "+(e.includes("-")?t(e.replaceAll("-",""))+" ":"")},bg=n=>n.replace(/^([\d.]+)(?=[^\d.])/,"$1 "),wg=n=>Do(n.replaceAll("-"," ")).split(" ").filter(Boolean),_h=(n,e)=>wg(e).every(t=>n.includes(" "+t)||n.includes(" "+bg(t))),og=(n,e,t)=>{let i=Do(n),s=wg(t);return i.startsWith(" "+s.join(" "))||i.startsWith(" "+s.map(bg).join(" "))?0:_h(i,t)?1:_h(Do(n,e),t)?2:3};Eg=()=>Dt.q.trim()||Dt.volt||Dt.age;Tg=(n,e)=>{n.has(e)?n.delete(e):n.add(e),lr()},Fd=(n,e,t)=>{let i=zd.has(n);return[A("button.group",{"data-k":"u"+n,"aria-expanded":i,onclick:()=>Tg(zd,n)},Ke(i?"open":"shut","tiny"),Ke(e,"accent"),A("span",{},n),A("small",{},`${t.length}`)),i&&t.map(Wd)]},Od=(n,...e)=>{let t=!Vd.has(n);return[A("button.category",{"data-k":"y"+n,"aria-expanded":t,onclick:()=>Tg(Vd,n)},A("span",{},n),Ke(t?"open":"shut","tiny accent")),t&&e]},cg=(n,e=sa[n][0])=>A("a.feature",{href:yt(n)},Ke(sa[n][1]),A("span",{},e),Ke("shut","end"))});function Rg([n,e]){if(n==="with"&&re.cable[e])ce.ids.includes(e)||(ce.ids=[e,re.entry[e].Related.find(t=>re.cable[t])||re.cables.find(t=>t.spec.Id!==e).spec.Id]);else if(n){let t=n.split(",").filter(i=>re.cable[i]).slice(0,3);t.length>1&&(ce.ids=t)}ce.ids.length<2&&(ce.ids=[...re.ideas[0][1]]),document.title="Compare cables \xB7 Network Anatomy",Nn(qS),ce.table=!1,ce.target=ce.peel=0,Us(-48,20,"corner"),pt.yaw=G.yaw+(Bt.matches?0:16),pt.pitch=G.pitch,Et.showFloor(!1),Bo(),Wn()}function Cg(){for(let n of ce.cells)n.dispose();ce.cells=[]}function Bo(){Cg(),ce.ids=ce.ids.slice(0,Jd());let n=Math.max(...ce.ids.map(e=>re.cable[e].outerR))/1e3;ce.cells=ce.ids.map(e=>{let t=ce.scale?1:re.cable[e].outerR/1e3/n,i=Math.max(.36,n*7)*t,s=new Hi(e,i,(i-.09*t)/Math.max(6,Uo(e).Layers.length-1));return s.setPeel(ce.peel),Et.scene.add(s.root),s}),ce.target=Math.min(ce.target,Fo()),ce.fresh=!0,wi("#/compare/"+ce.ids.join(",")),Oo()}function Oo(){document.body.classList.toggle("table",ce.table&&Ne()),xi("Compare cables",null,0,null,()=>Mt(yt(Kt()))),ae("head").lastChild.before(A("div.tabs",{},Ne()?[["Models",!1],["Table",!0]].map(([n,e])=>A("button.chip"+(ce.table===e?".on":""),{onclick:()=>{ce.table=e,Oo()}},n)):A("span.small",{},"They turn, zoom and strip together"),A("i.grow"),ce.ids.length<Jd()&&A("button",{onclick:()=>Ag(ce.ids.length)},"+  Add a cable"),A("button",{onclick:YS},Ne()?"Suggested":"Suggested comparisons"))),ut(ae("cover"),A("div.strips"+(G.h<300?".row2":""),{},ce.ids.map((n,e)=>{let t=Uo(n),i=Math.min(Math.round(ce.target),t.Layers.length-1);return A("div.strip",{},A("button.stripname",{"data-k":"n"+e,"aria-label":`Cable ${Zd(e)}: ${t.Short}. Change it`,onclick:()=>Ag(e)},A("b.mark",{},Zd(e)),A("span",{},t.Short),Ke("open","tiny accent")),ce.ids.length>2&&A("button.square",{"aria-label":"Take away "+t.Short,onclick:()=>{ce.ids.splice(e,1),Bo()}},Ke("clear")),A("p.nowat",{},i===0?t.Layers[0].Name:i>=t.Layers.length-1?"Down to the conductor":`Down to: ${Pn(t.Layers[i].Name)}`),A("p.dia",{},`\xD8 ${ls(re.cable[n].outerR*2)} mm`))}))),Kd(),Pg(),ot()}function Kd(){ce.std=G.standard;let n=(e,t,i,s)=>A("button"+(t?".main":""),{"data-k":e,disabled:!i,onclick:s},e);ut(ae("foot"),A("div.row.wrap",{},n("Put back",!1,ce.target>.5,()=>fr(ce.target-1)),n("Strip a layer",!0,ce.target<Fo()-.5,()=>fr(ce.target+1)),n(ce.target>.5?"All back":"Strip all",!1,!0,()=>fr(ce.target>.5?0:Fo())),A("i.break"),["corner","front","side"].map((e,t)=>n(["Angled","Cut end","Side"][t],G.standard===e,!0,()=>ya(...Ma[e],e))),n(ce.scale?"Same scale":"Fit each",ce.scale,!0,()=>{ce.scale=!ce.scale,Bo()})))}function Pg(){let n=ce.ids.length,e=ce.ids.map(s=>re.cable[s].compare),t=e[0].map(([,s],r)=>e.some(a=>a[r][1]!==s)),i=Math.max(...ce.ids.map(s=>Uo(s).Layers.length));ut(ae("right"),A("div.tablehead",{},A("h2",{},`${t.filter(Boolean).length} of ${e[0].length} differ`),A("button"+(ce.only?".main":""),{"data-k":"only","aria-pressed":ce.only,onclick:()=>{ce.only=!ce.only,Pg()}},"Only differences")),A("div.scroll",{"data-scroll":"table",tabindex:-1},A("table.compare",{},A("thead",{},A("tr",{},ce.ids.map((s,r)=>A("th",{scope:"col"},A("a.btn",{href:yt(s),title:"Open it in the library"},`${Zd(r)}  ${Uo(s).Short}`))))),e[0].map(([s],r)=>(!ce.only||t[r])&&A("tbody"+(t[r]?".differs":""),{},A("tr",{},A("th",{colspan:n,scope:"rowgroup"},s+(t[r]?"":"  (the same)"))),A("tr",{},e.map(a=>A("td",{},a[r][1])))))),A("h3.sec",{},"Layers, from the outside in"),A("div.layers",{style:`grid-template-columns:repeat(${n},minmax(0,1fr))`},Array.from({length:i},(s,r)=>ce.ids.map(a=>{let o=Uo(a),l=o.Layers[r];return l?A("div"+(r===Math.min(Math.round(ce.target),o.Layers.length-1)?".on":""),{},A("i.swatch",{style:`background:${jc(l.CoreColours?l.CoreColours[0]:l.Colour)}`}),l.Name):A("span")}))),A("p.note",{},"Typical dimensions, as the models are drawn; they vary between makers. Press a cable\u2019s name to open it in the library.")))}function Ig(n,e){let t=ae("dialog");t.className="pickdialog",t.replaceChildren(A("div.titlerow",{},A("h1",{},n),A("button",{onclick:()=>t.close()},"Cancel")),...e.flat(3)),t.showModal()}function YS(){Ig("Suggested comparisons",re.ideas.map(([n,e])=>A("button.wide",{onclick:Lg(()=>{ce.ids=[...e],ce.target=ce.peel=0})},n)))}function Ag(n){let e;Ig("Choose a cable",re.cables.map(t=>{let i=t.spec.Id,s=ce.ids.includes(i);return[e!==t.family&&A("h3.sec",{},e=t.family)||"",A("button.wide",{disabled:s,onclick:Lg(()=>{ce.ids[n]=i})},t.spec.Short+(s?"   (shown)":""))]}))}var ce,Zd,$S,TT,Jd,Fo,Uo,pt,Xn,fr,ya,Ma,qS,Lg,Ng=Vt(()=>{Cn();Hn();ah();Os();Vi();ps();dr();ce={ids:[],cells:[],target:0,peel:0,scale:!0,only:!1,table:!1,home:[],fresh:!0},Zd=n=>"ABC"[n],$S=Math.tan(Math.PI/12),TT=Math.PI/180,Jd=()=>Ne()?2:3,Fo=()=>Math.max(0,...ce.cells.map(n=>n.n-1)),Uo=n=>re.cable[n].spec,pt={yaw:0,pitch:0,half:.1,pan:new N},Xn=new ns;Xn.layers.enableAll();fr=n=>{ce.target=Math.min(Fo(),Math.max(0,n)),Oo()},ya=(n,e,t)=>{Us(n,e,t),Kd()},Ma={corner:[-48,20],front:[-90,0],side:[0,0]},qS={key(n){let e={Escape:()=>Mt(yt(Kt()))," ":()=>fr(ce.target+1),Enter:()=>fr(ce.target+1),Backspace:()=>fr(ce.target-1),x:()=>fr(ce.target>.5?0:Fo()),1:()=>ya(...Ma.corner,"corner"),r:()=>ya(...Ma.corner,"corner"),f:()=>ya(...Ma.corner,"corner"),2:()=>ya(...Ma.front,"front"),3:()=>ya(...Ma.side,"side")}[n];return e?.(),!!e},modal:()=>ae("dialog").open,turned:()=>{ce.std!==G.standard&&Kd()},leave:Cg,frame:()=>({at:new N,half:new N(.1,.1,.1)}),tick(n){if(ce.low!==G.h<300&&(ce.low=G.h<300,ce.fresh=!0,Oo()),ce.was!==Ne()&&(ce.was=Ne(),ce.ids.length>Jd()?Bo():Oo()),ce.peel===ce.target)return!1;ce.peel=Bt.matches?ce.target:yi(ce.peel,ce.target,n*Math.max(1.15,Math.abs(ce.target-ce.peel)*1.2));for(let e of ce.cells)e.setPeel(ce.peel);return!0},paint(n){let e=ce.fresh||Bt.matches?1:1-Math.exp(-n*9),t=ce.cells.length,i=6,s=G.h<300,r=s?G.h:(G.h-i*(t-1))/t,a=s?(G.w-i*(t-1))/t:G.w,o=[pt.yaw,pt.pitch,pt.half,pt.pan.x,pt.pan.y,pt.pan.z];pt.yaw+=(((G.yaw-pt.yaw)%360+540)%360-180)*(Bt.matches?1:1-Math.exp(-n*9)),pt.pitch+=(G.pitch-pt.pitch)*(Bt.matches?1:1-Math.exp(-n*9)),pt.pan.lerp(G.pan,e);let[l,c,h]=Gi(pt.yaw,pt.pitch),f=ce.cells.map(p=>{let x=Math.abs(l.x)*p.length/2+Math.hypot(l.y,l.z)*p.R*1.2,d=Math.abs(c.x)*p.length/2+Math.hypot(c.y,c.z)*p.R*1.2;return Math.max(d/Math.max(.3,1-92/r),x/(Math.max(.3,1-40/a)*Math.max(.2,a/r)))}),u=Math.max(...f),m=u*G.zoom;return pt.half+=(m-pt.half)*e,ce.fresh=!1,bi.yaw=pt.yaw,bi.pitch=pt.pitch,bi.dist=pt.half*G.h/r/$S,Ot.setScissorTest(!0),Xn.quaternion.setFromRotationMatrix(new ft().makeBasis(l,c,h.clone().negate())),ce.cells.forEach((p,x)=>{let d=ce.scale?1:f[x]/u,g=s?x*(a+i):0,S=s?0:(t-1-x)*(r+i),C=pt.half*d,w=new N(p.length/2,0,0);ce.cells.forEach(R=>{R.root.visible=R===p}),p.cap.visible=h.x<.96,Xn.top=C,Xn.bottom=-C,Xn.right=C*a/r,Xn.left=-Xn.right,Xn.near=.05,Xn.far=4,Xn.position.copy(w).addScaledVector(pt.pan,d).addScaledVector(h,-1),Xn.updateProjectionMatrix(),Xn.updateMatrixWorld(),Et.look.copy(w),Et.update(pt.yaw,{at:w,half:new N(p.length/2,p.R,p.R)},1),Ot.shadowMap.needsUpdate=!0,Ot.setViewport(g,S,a,r),Ot.setScissor(g,S,a,r),Et.render(Xn,a,r)}),Ot.setScissorTest(!1),Ot.setViewport(0,0,G.w,G.h),[pt.yaw,pt.pitch,pt.half,pt.pan.x,pt.pan.y,pt.pan.z].some((p,x)=>Math.abs(p-o[x])>1e-5)}};Lg=n=>()=>{ae("dialog").close(),n(),Bo()}});async function yh(n){let e=await na(n),t=new qt,i=e.flows.map(l=>({...l,lit:0,...Im(l),meshes:[]})),s=(e.pieces||[]).map(l=>({...l,meshes:[]})),r=[],a=[];for(let l of e.draw){if(l.flow!==void 0){let h=i[l.flow];for(let[f,u]of[[h.behind,1],[h.seen,2]]){let m=nr(e,l.d);m.material=f,m.renderOrder=u,m.castShadow=m.receiveShadow=!1,t.add(m),h.meshes.push(m)}continue}let c=nr(e,l.d);l.noShadow&&(c.castShadow=!1),(l.lamp||l.spark)&&(c.material=rs(e.mats[l.d[1]].userData.finish),(l.lamp?r:a).push(c)),l.piece!==void 0&&s[l.piece].meshes.push(c),t.add(c)}let o=await Promise.all(e.kits.map(async l=>{let c=await Ls.make(l.kit);c.root.position.copy(Vn(l.at)),c.root.quaternion.set(...l.turn),t.add(c.root),c.setApart(l.apart);for(let h of l.hidden)c.setLook(h,"hidden");if(l.piece>=0)for(let h of c.parts)s[l.piece].meshes.push(...h.meshes);return c}));return t.updateMatrixWorld(!0),t.traverse(l=>{(l.isMesh||l.isGroup)&&(l.matrixWorldAutoUpdate=!1)}),{...e,root:t,flows:i,pieces:s,lamps:r,spark:a,kits:o}}var jd=Vt(()=>{Cn();Hn();sh();Is()});async function Fg([n]){let e=++Qd;Nn(KS),document.title="The supply journey \xB7 Network Anatomy",Ti=!1,Ze=n?Math.min(re.tour.length-1,Math.max(0,n|0)):Ze>=re.tour.length-1?0:Ze,wa(),ae("wait").hidden=!!Ei;try{Ei||=await yh("supply")}catch{ae("wait").hidden=!1,ae("wait").textContent="The journey could not be loaded. Check the connection and try again.";return}e!==Qd||document.body.dataset.mode!=="tour"||(ae("wait").hidden=!0,Et.scene.add(Ei.root),wa(),ba(Ze),Si(14),Wn())}function ba(n){Ze=Math.min(re.tour.length-1,Math.max(0,n));let e=re.tour[Ze];Mh=0,Mi(Ze===0&&G.w<G.h*1.1?122:e.Yaw,e.Pitch),wi("#/tour/"+Ze),wa()}function Og(){Ti=!Ti,Ti&&Ze>=re.tour.length-1&&ba(0),Mh=0,wa()}function wa(){let n=re.tour[Ze],e=Ne(),[t,i]=!e||!Ze?[0,5]:ZS[Ze]||[5,5],s=re.tour.length;ae("head").replaceChildren(),ae("right").replaceChildren(),ut(ae("cover"),A("div.key",{},A("h1",{},"The supply journey"),Ei&&JS.slice(t,i+1).map((a,o)=>A("p",{},A("i",{style:`background:${Qc(Ei.colours[t+o])}`}),a))),A("button.close.main",{onclick:()=>Mt(yt(Kt()))},"Close"),us("An illustration: not to scale."));let r=n.Owner&&A("span.tag",{style:`background:${n.Owner.startsWith("Network")||n.Part===0?"var(--deep)":n.Owner==="Energy supplier"?"var(--amber)":"var(--green)"}`},e?n.Short||n.Owner:"Belongs to: "+n.Owner);ut(ae("foot"),A("div.tour",{},A("div.parts",{role:"group","aria-label":"Parts of the network"},re.tourParts.map((a,o)=>A("button.chip"+(n.Part===o?".on":""),{"data-k":"a"+o,onclick:()=>Xi(o?re.tour.findIndex(l=>l.Part===o):1)},a))),A("div.stops",{role:"group","aria-label":"Stops"},re.tour.map((a,o)=>A("button"+(o===Ze?".on":o<Ze?".done":""),{"data-k":"s"+o,title:a.Title,"aria-label":`Stop ${o}: ${a.Title}`,"aria-current":o===Ze?"step":null,onclick:()=>Xi(o)}))),A("h2",{"aria-live":"polite"},(Ze?`${Ze}.  `:"")+n.Title),A("p.volts",{},r,A("span",{},n.Voltage)),A("p.tourtext",{"data-scroll":"t"+Ze},n.Text),A("div.row.wrap",{},A("button",{"data-k":"back",disabled:!Ze,onclick:()=>Xi(Ze-1)},Ke("back"),"Back"),A("button.main.grow1",{"data-k":"next",onclick:()=>Xi(Ze===s-1?0:Ze+1)},Ze===s-1?"Start again":["Next",Ke("shut")]),A("button"+(Ti?".main":""),{"data-k":"play",onclick:Og},Ti?"Pause":"Play"),eh(n.Links.slice(0,e?2:3))))),ot()}var Ei,Ze,Ti,Mh,Dg,Sa,Qd,ZS,JS,Xi,KS,Ug,Bg=Vt(()=>{Cn();Hn();jd();Os();Vi();ps();dr();Ze=0,Ti=!1,Mh=0,Dg=0,Sa=0,Qd=0,ZS=[[0,5],[0,0],[0,1],[1,1],[1,2],[2,3],[3,3],[3,3],[3,4],[4,4],[4,4],[4,5]],JS=["400,000 V","132,000 V","33,000 V","11,000 V","400/230 V, three phase","230 V, one phase"];Xi=n=>{Ti=!1,ba(n)};KS={slow:1.5,deep:140,key(n){let e={Escape:()=>Mt(yt(Kt()))," ":()=>Xi(Ze+1),Enter:()=>Xi(Ze+1),PageDown:()=>Xi(Ze+1),Backspace:()=>Xi(Ze-1),PageUp:()=>Xi(Ze-1),Home:()=>Xi(0),p:Og,r:()=>ba(Ze),f:()=>ba(Ze)}[n];return e?.(),!!e},modal:()=>ae("dialog").open,leave(){Ti=!1,Qd++,Ei?.root.removeFromParent(),ae("wait").hidden=!0},frame:()=>ki([re.tour[Ze].Centre,re.tour[Ze].Size]),ground:()=>Ei&&ki(Ei.ground),insets:()=>({top:26,foot:26,left:20,right:20}),limit(){G.yaw=Math.min(256,Math.max(104,G.yaw)),G.pitch=Math.min(80,Math.max(-8,G.pitch))},tick(n){if(!Ei)return!1;Ti&&(Mh+=n,Mh>2.5+re.tour[Ze].Text.length/24&&(Ze>=re.tour.length-1?(Ti=!1,wa()):ba(Ze+1)));let e=!Bt.matches||Ti;e&&(Dg+=n);for(let t of Ei.flows){let i=Ze===0||t.from<=Ze?t.side?.22:Ze===0||t.from===Ze?1:.6:0;t.lit!==i&&(t.lit=Bt.matches?i:yi(t.lit,i,n*1.6),e=!0),t.u.lit.value=t.lit,t.u.phase.value=Dg*t.speed/t.every%1;for(let s of t.meshes)s.visible=t.lit>0}Sa=yi(Sa,Ze===0||Ze===re.tour.length-1?1:0,n*1.6);for(let t of Ei.lamps){let i=.05+2.4*Sa;t.material.emissive.setRGB(i,.75*i,.4*i,ci),t.material.color.setRGB(.6+.4*Sa,.58+.27*Sa,.54+.06*Sa,$t)}return Ug!==Ne()&&(Ug=Ne(),wa()),e?"flow":!1}},Ug=Ne()});function bh(n,e,t){let i=re.earthing,s=(l,c)=>Math.hypot(l[0]-c[0],l[1]-c[1]),r=i.metBar;if(s(n,Gg)<Math.max(2.2,t*.9))return"star";if(n[0]>=r[0]&&n[1]>=r[1]&&n[0]<=r[0]+r[2]&&n[1]<=r[1]+r[3]||s(n,Hg(r))<t)return"met";for(let[l,c,h]of i.rods)if(h.includes(e)&&s(n,[c[0],c[1]+2.5])<Math.max(3.2,t))return l;let a=null,o=t;for(let l of i.wires)if(l.In.includes(e))for(let c=1;c<l.Path.length;c++){let h=zg(n,l.Path[c-1],l.Path[c]);h<o&&(o=h,a=l.Id)}return a||(i.boxes.find(l=>l.Id&&l.In.includes(e)&&n[0]>=l.Rect[0]&&n[1]>=l.Rect[1]&&n[0]<=l.Rect[0]+l.Rect[2]&&n[1]<=l.Rect[1]+l.Rect[3])?.Id??null)}function jS(n,e){let t=re.earthing;if(n==="star")return Gg;if(n==="met")return Hg(t.metBar);if(n==="electrode")return[43.5,50];let i=t.boxes.find(a=>a.Id===n);if(i)return[i.Rect[0]+i.Rect[2]/2,i.Rect[1]+2];let s=t.wires.find(a=>a.Id===n&&a.In.includes(e));if(!s)return[50,30];let r=s.Path.length>>1;return[(s.Path[r-1][0]+s.Path[r][0])/2,(s.Path[r-1][1]+s.Path[r][1])/2]}function wh(n,e,t,i,s){let r=re.earthing,a=.55,o=p=>p.In.includes(n),l=[],c=s?2.7:1.75,h=(p,x,d,g="",S="middle")=>l.push(`<text x="${p}" y="${x}" text-anchor="${S}" font-size="${c}" class="${g}">${d}</text>`),f=(p,x=.6)=>l.push(`<rect x="${p[0]-x}" y="${p[1]-x}" width="${p[2]+2*x}" height="${p[3]+2*x}" rx="1.2" fill="#19b8c7"/>`),u=(p,x,d,g="")=>l.push(`<polyline points="${kg(p)}" fill="none" stroke="${x}" stroke-width="${d}" ${g}/>`);l.push('<rect x="0" y="47" width="78" height="15" fill="#33291f"/><path d="M0 47H78" stroke="#598040" stroke-width=".4"/>');for(let p of r.boxes.filter(o)){let x=p.Rect;t&&t===p.Id&&f(x),l.push(`<rect x="${x[0]}" y="${x[1]}" width="${x[2]}" height="${x[3]}" rx=".8" fill="${p.Id==="appliance"&&e!=="Normal"?"#4a2527":"#202833"}" stroke="#3a4655" stroke-width=".25"/>`),h(x[0]+x[2]/2,p.Id==="pipes"?x[1]+x[3]/2+c/3:x[1]-1,s?p.Short:p.Name)}for(let p of r.wires.filter(o))t&&p.Id===t&&u(p.Path,"#19b8c7",a+1.3,'stroke-linejoin="round" stroke-linecap="round"');for(let p of r.wires.filter(o)){let x=p.Look,d=x==="Pen"?a*1.7:a;u(p.Path,{Line:"#c77838",Neutral:"#3373f2",Earth:"#33b340",Pen:"#3373f2",Plain:"#bfc7d1"}[x],d,'stroke-linecap="square"'),(x==="Earth"||x==="Pen")&&u(p.Path,x==="Pen"?"#33b340":"#f2d91a",d,'stroke-dasharray="1 1"')}for(let[p,[x,d],g]of r.rods)g.includes(n)&&(p===t&&p==="electrode"&&f([x-2.6,d,5.2,5]),l.push(`<path d="M${x} ${d}v2.4M${x-2.4} ${d+2.4}h4.8M${x-1.6} ${d+3.5}h3.2M${x-.8} ${d+4.6}h1.6" stroke="${p===t?"#fff":"#bfc7d1"}" stroke-width=".32" fill="none"/>`));for(let p=0;p<4;p++)l.push(`<circle cx="12.6" cy="${13.6+p*2}" r=".9" fill="none" stroke="#d5a36c" stroke-width=".3"/>`);t==="star"&&l.push('<circle cx="9" cy="22" r="1.9" fill="#19b8c7"/>'),l.push('<circle cx="9" cy="22" r="1.3" fill="#d5a36c"/><rect x="40.5" y="11.6" width="6" height="2.8" rx=".5" fill="#e8e4da"/><path d="M41 13H46" stroke="#c77838" stroke-width=".3"/>');let m=r.metBar;t==="met"&&f(m),l.push(`<rect x="${m[0]}" y="${m[1]}" width="${m[2]}" height="${m[3]}" rx=".5" fill="#b8923f"/>`+[0,1,2,3].map(p=>`<circle cx="${m[0]+m[2]*(.14+.24*p)}" cy="${m[1]+m[3]/2}" r=".5" fill="#6b5322"/>`).join("")),l.push('<path d="M91 13V22" stroke="#bfc7d1" stroke-width=".32"/><rect x="89.3" y="14.6" width="3.4" height="5.8" rx=".5" fill="#8d99a6"/>'),e==="BrokenPen"&&l.push('<rect x="21.4" y="20.9" width="3.2" height="2.2" fill="#171d25"/><path d="M22 20.6L24 23.4M22 23.4L24 20.6" stroke="#eb5240" stroke-width=".5"/>'),e==="Fault"&&l.push('<path d="M91 14V26.5" stroke="#eb5240" stroke-width=".4"/><circle class="throb" cx="91" cy="26.5" r="1" fill="#eb5240"/>');for(let[p,x]of r.systems.find(d=>d.id===n).cases.find(d=>d.id===e).currents){let d=[Sh.load,Sh.back,Sh.danger][p];for(let[g,S]of[["#171d25",1.15],[d,.85]])l.push(`<polyline class="run" points="${kg(x)}" fill="none" stroke="${g}" stroke-width="${S}" stroke-linecap="round" stroke-dasharray="0 4.5"/>`)}if(i){h(24,11.7,"L"),h(n==="TNCS"?34:24,20.7,n==="TNCS"?"PEN":"N"),n==="TNS"&&h(24,29.7,"PE"),h(62,40.6,"MET");let p=t&&r.items.find(x=>x.Id===t);if(p){let x=jS(t,n),d=p.Name.length*c*.56+2,g=Math.min(100-d,Math.max(0,x[0]+1.5)),S=Math.max(0,x[1]-5.2);l.push(`<path d="M${x[0]} ${x[1]}L${g+1} ${S+c+1}" stroke="#19b8c7" stroke-width=".25"/><rect x="${g}" y="${S}" width="${d}" height="${c+1.3}" rx=".6" fill="#0e6f7b" stroke="#19b8c7" stroke-width=".15"/>`),h(g+d/2,S+c*.82+.5,p.Name,"named")}}return`<svg class="diagram" viewBox="-1 0 102 63" role="img" aria-label="${i?`Schematic of a ${r.systems.find(p=>p.id===n).name} supply`:"An earthing schematic"}">${l.join("")}</svg>`}function Eh(n,e){let t=n.getScreenCTM().inverse(),i=new DOMPoint(e.clientX,e.clientY).matrixTransform(t);return{p:[i.x,i.y],reach:Math.max(1.6,(e.pointerType==="touch"?18:10)*t.a)}}var Sh,zg,Vg,Hg,Gg,kg,Ea,ef=Vt(()=>{Hn();Sh={load:"#ff9e38",back:"#40bfff",danger:"#ff4033"},zg=(n,e,t)=>{let i=t[0]-e[0],s=t[1]-e[1],r=i*i+s*s,a=r?Math.min(1,Math.max(0,((n[0]-e[0])*i+(n[1]-e[1])*s)/r)):0;return Math.hypot(e[0]+i*a-n[0],e[1]+s*a-n[1])},Vg=zg,Hg=n=>[n[0]+n[2]/2,n[1]+n[3]/2],Gg=[9,22],kg=n=>n.map(e=>e.join(",")).join(" ");Ea=Sh});async function Zg([n]){let e=++nf;Nn(QS),document.title="Earthing lab \xB7 Network Anatomy",ko.includes(n)&&(xe.sys=n),af(),Aa(),ae("wait").hidden=!!en;try{en||=await yh("earthing")}catch{ae("wait").hidden=!1,ae("wait").textContent="The lab could not be loaded. Check the connection and try again.";return}e!==nf||document.body.dataset.mode!=="earthing"||(ae("wait").hidden=!0,Et.scene.add(en.root),Th=void 0,Aa(),Ta(),Si(),Wn())}function af(){xe.now==="BrokenPen"&&xe.sys!=="TNCS"&&(xe.now="Normal"),xe.item&&!rf(xe.item)["In"+xe.sys]&&(xe.item=null),xe.view===2&&!xe.item&&(xe.item="met")}function Bs(n){let e={...xe};Object.assign(xe,n),af(),(xe.view!==e.view||xe.view===2&&xe.sys!==e.sys)&&Ta(),wi("#/earthing/"+xe.sys),Aa()}function Ah(n){xe.item=n===xe.item&&xe.view!==2?null:n,xe.view===2&&(af(),Ta()),Aa()}function pr(n){let e=qg(),t=e.findIndex(i=>i.Id===xe.item);xe.item=e[t<0?n>0?0:e.length-1:(t+n+e.length)%e.length].Id,xe.view===2&&Ta(),Aa()}function Aa(){let n=Ne(),e=Yg(),t=qg(),i=e.cases.find(a=>a.id===xe.now),s=xe.item&&rf(xe.item),r={Normal:[[Ea.load,"Current out"],[Ea.back,"Current back"]],Fault:[[Ea.danger,"Fault current"]],BrokenPen:[[Ea.load,"Current out"],[Ea.danger,"Where it shouldn\u2019t be"]]}[xe.now];xi("Earthing lab",n?["TN-C-S","TN-S","TT"]:["TN-C-S (PME)","TN-S","TT"],ko.indexOf(xe.sys),a=>Bs({sys:ko[a]}),()=>Mt(yt(Kt()))),ae("gl").style.visibility=xe.view===0?"hidden":"",ut(ae("cover"),xe.view===0&&A("div.sheet",{html:wh(xe.sys,xe.now,xe.item,!0,n),onclick:a=>{let o=Eh(a.currentTarget.firstChild,a),l=bh(o.p,xe.sys,o.reach);(l||xe.item)&&Ah(l||xe.item)}}),A("div.key",{},r.map(([a,o])=>A("p",{},A("i",{style:`background:${a}`}),o))),xe.view===2&&[A("button.arrow",{"aria-label":"Previous part",onclick:()=>pr(-1)},Ke("back")),A("button.arrow.on",{"aria-label":"Next part",onclick:()=>pr(1)},Ke("shut"))],us(xe.view===0?"Simplified, single phase.":n?"Not to scale.":"Not to scale. The supply\u2019s conductors are drawn apart; in the street they\u2019re one cable.")),ut(ae("foot"),th(["Schematic","Installation","Component"],xe.view,a=>Bs({view:a}))),ir("earth"+xe.sys+(ks()?xe.item:""),ks()?[A("p.small",{},`${t.indexOf(s)+1} of ${t.length}`),A("h2",{},s.Name),A("p",{},Wg(s))]:[A("h2",{},e.long),A("p",{},e.summary)],A("h3.sec",{},"What\u2019s happening"),e.cases.map(a=>So(null,a.name,a.text,a.id===xe.now,()=>Bs({now:a.id}))),i.figures&&zi("The figures",i.figures,".copper"),xe.now==="BrokenPen"&&zi("Stay safe","Tingles from taps or metal cases, or lights that go very bright or dim, can be signs. Don\u2019t touch the metalwork, and call 105 straight away.",".warm"),A("h3.sec",{},"What\u2019s in it"),t.map((a,o)=>So(`${o+1}`,a.Name,xe.view===2?null:Wg(a),a.Id===xe.item,()=>Ah(a.Id))),zi("What the letters mean",e.letters),A("p.note",{},"Written from public information from the network operators and the IET. The impedances are the usual highest figures, not guaranteed ones: a supply\u2019s own is found by measuring. Which system a property has depends on its supply.")),ot()}var xe,ko,en,nf,tf,Th,sf,qg,rf,Yg,Wg,ks,Ta,Xg,QS,$g,Jg=Vt(()=>{Cn();Hn();jd();Os();Vi();ef();Is();ps();dr();xe={sys:"TNCS",now:"Normal",view:1,item:null},ko=["TNCS","TNS","TT"],nf=0,tf=0,sf=()=>re.earthing,qg=()=>sf().items.filter(n=>n["In"+xe.sys]),rf=n=>sf().items.find(e=>e.Id===n),Yg=()=>sf().systems.find(n=>n.id===xe.sys),Wg=n=>n.About+(n[xe.sys]?" "+n[xe.sys]:""),ks=()=>xe.view===2&&xe.item;Ta=()=>Mi(ks()&&xe.item==="sourceearth"?176:ks()?172:170,ks()?9:13);Xg=n=>{let[e,t,i]=en.framing[n];return n==="earthing"&&xe.sys==="TT"?[[-.14,.2,-.1],[1.05,.75,.4],[-.3,.22,-.36]]:[e,t,i]},QS={slow:2.2,get flat(){return xe.view===0},key(n){let e=Yg().cases.map(i=>i.id),t={Escape:()=>Mt(yt(Kt())),1:()=>Bs({view:0}),2:()=>Bs({view:1}),3:()=>Bs({view:2}),Tab:()=>{if(document.activeElement!==document.body)return!1;Bs({sys:ko[(ko.indexOf(xe.sys)+1)%3]})},x:()=>Bs({now:e[(e.indexOf(xe.now)+1)%e.length]})," ":()=>pr(1),Enter:()=>pr(1),PageDown:()=>pr(1),Backspace:()=>pr(-1),PageUp:()=>pr(-1),r:Ta,f:Ta}[n];return t?t()!==!1:!1},modal:()=>ae("dialog").open,leave(){nf++,en?.root.removeFromParent(),ae("wait").hidden=!0},frame(){return en?ks()?ki(Xg(xe.item)):ki(en.all):{at:new N,half:new N(1,1,1)}},ground:()=>en&&ki(en.ground),insets:()=>({top:Ne()?20:34,foot:Ne()?20:34,left:ks()?60:20,right:ks()?60:20}),limit(){G.yaw=Math.min(256,Math.max(100,G.yaw)),G.pitch=Math.min(80,Math.max(-25,G.pitch))},tick(n){if($g!==Ne()&&($g=Ne(),Aa()),!en||xe.view===0)return!1;Bt.matches||(tf+=n);let e=xe.now==="BrokenPen",t=!Bt.matches;for(let s of en.pieces)if(s.only){let r=s.only===xe.sys&&(e||!s.broken)&&!(e&&s.whole);for(let a of s.meshes)a.visible=r;s.off=!r}for(let s of en.flows){let r=s.case===xe.now&&(!s.in||s.in===xe.sys),a=r?Bt.matches?1:yi(s.lit,1,n*2):0;a!==s.lit&&(t=!0),s.lit=s.u.lit.value=a,s.u.phase.value=Bt.matches?.3:tf*s.speed/s.every%1;for(let o of s.meshes)o.visible=r}for(let s of en.spark){s.visible=xe.now==="Fault";let r=1.6+1.2*Math.sin(tf*9);s.material.emissive.setRGB(r,.3*r,.15*r,ci)}let i=xe.view===2?null:xe.item;if(i!==Th){Th=i;for(let s of en.pieces)for(let r of s.meshes)r.userData.plain||=r.material,r.material=s.id===Th?Cm(r.userData.plain,s.path?.15:.12,s.path?.8:.45):r.userData.plain;t=!0}return t?"flow":!1},press(n,e){if(xe.view===0||!en)return;let t=null,i=Ln?16:9;for(let s of en.pieces)if(s.path&&!s.off)for(let r=1;r<s.path.length;r++){let a=Jt(Vn(s.path[r-1])),o=Jt(Vn(s.path[r]));if(!a.front||!o.front)continue;let l=Vg([n,e],[a.x,a.y],[o.x,o.y]);l<i&&(i=l,t=s.id)}if(!t){let s=or(n,e).ray,r=new xn,a=new N,o=1e9;for(let l of en.pieces)if(!l.path&&!l.off)for(let c of l.meshes){if(!c.visible)continue;c.geometry.boundingBox||c.geometry.computeBoundingBox(),r.copy(c.geometry.boundingBox).applyMatrix4(c.matrixWorld);let h=r.getSize(a).lengthSq();h<o&&s.intersectsBox(r)&&(o=h,t=l.id)}}t&&(xe.view!==2||t!==xe.item)?Ah(t):!t&&xe.view===1&&xe.item&&Ah(xe.item)},over(){if(xe.view===0||!en)return;let n=xe.item?!Ne()||xe.view!==2?[xe.item]:[]:Ne()?[]:["star","cutout","met","consumer","bonding",{TNCS:"pen",TNS:"sheath",TT:"electrode"}[xe.sys]];for(let e of n){let t=Jt(Vn(Xg(e)[2]));ct.inside(t)&&ct.name(e,t,rf(e).Name,e===xe.item)}}},$g=Ne()});async function uf(n){let e=await na("fault-"+n),t=new qt;for(let i of["good","bad"]){let s=t[i]=new qt;s.add(...e[i].map(r=>nr(e,r))),t.add(s)}return t.good.visible=!1,t}async function jg([n]){Nn(eb);let e=re.faults.findIndex(t=>t.Id===n);await pf(e<0?mr:e)}async function pf(n){let e=++lf;mr=n,jt=-1,$i=!1,wi("#/faults/"+gs().Id),document.title=`${gs().Name} \xB7 Fault lab`,Rh(),ae("wait").hidden=!1;let t;try{t=await uf(gs().Id)}catch{ae("wait").textContent="That model could not be loaded. Check the connection and try again.";return}e===lf&&(ms?.removeFromParent(),ms=t,Et.scene.add(t),t.updateMatrixWorld(!0),ae("wait").hidden=!0,ae("wait").textContent="Loading\u2026",Mi(172,14),Si(),Wn())}function zs(n){jt=n,n>=0&&($i=!1),Mi(172,n<0?14:10),Rh()}function Rh(){let n=gs(),e=Ne(),t=re.faults.length;xi("Fault lab",e?null:re.faults.map(i=>i.Short),mr,pf,()=>Mt(yt(Kt()))),e&&ae("head").lastChild.before(A("div.stepper",{},A("button.square",{"aria-label":"Previous fault",onclick:()=>zo(-1)},Ke("back")),A("strong",{},`${n.Short}  (${mr+1} of ${t})`),A("button.square",{"aria-label":"Next fault",onclick:()=>zo(1)},Ke("shut")))),ut(ae("cover"),us(e?"An illustration.":"An illustration, made to show typical signs.")),ut(ae("foot"),A("div.row",{},th(["Damaged","Sound"],$i?1:0,i=>Qg(i===1)),A("button",{"data-k":"closer",onclick:cf},jt<0?"Look closer":jt+1<n.Spots.length?"Next place":"Whole view"),!e&&A("span.small.side",{},"Drag to turn it, scroll to zoom"))),ir("fault"+mr,A("h2",{},n.Name),A("p",{"aria-live":"polite"},$i?n.Sound:n.What),A("h3.sec",{},"Look closely at the damage"),n.Spots.map((i,s)=>So(`${s+1}`,i.Name,i.Text,s===jt,()=>zs(s===jt?-1:s))),zi("Stay safe",n.Safety,".warm"),nh("What can cause it",n.Causes),nh("What it can lead to",n.Consequences),nh("How it\u2019s found",n.Found),A("h3.sec",{},"In the library"),eh(n.Links),A("p.note",{},"For recognising damage only. It doesn\u2019t say how to open, test or repair anything. Guidance follows the HSE, the network operators and the fire services.")),ot()}var of,hf,df,ff,mr,jt,$i,ms,lf,gs,Qg,cf,zo,eb,Kg,mf=Vt(()=>{Cn();Hn();Os();Vi();ps();dr();of=(n,e,t)=>new N(n,e,t),hf=(n,e)=>({at:of(...n),half:of(...e).multiplyScalar(.5)});df=n=>hf([0,n.Height>n.Width?.06:0,0],[n.Width,n.Height,.04]),ff=n=>hf([0,(n.Height>n.Width?-.035:-n.Height*.62)+.02,0],[n.Width,.04,.09]),mr=0,jt=-1,$i=!1,lf=0,gs=()=>re.faults[mr];Qg=n=>{$i=n,n&&jt>=0&&zs(-1),Rh()},cf=()=>zs(jt+1<gs().Spots.length?jt+1:-1),zo=n=>pf((mr+n+re.faults.length)%re.faults.length),eb={slow:2.2,modal:()=>ae("dialog").open,leave(){lf++,ms?.removeFromParent(),ms=null,ae("wait").hidden=!0},key(n,e){let t=gs().Spots.length,i={Escape:()=>jt>=0?zs(-1):Mt(yt(Kt())),PageDown:()=>zo(1),Tab:()=>{if(document.activeElement!==document.body)return!1;zo(e.shiftKey?-1:1)},PageUp:()=>zo(-1)," ":cf,Enter:cf,Backspace:()=>zs(jt<0?t-1:jt-1),x:()=>Qg(!$i),r:()=>zs(jt),f:()=>zs(jt)}[n];return i?i()!==!1:!1},frame(){let n=gs(),e=n.Spots[jt];return e?hf([e.X,e.Y,e.Z],[e.Size*1.5,e.Size,e.Size*.3]):df(n)},ground:()=>ff(gs()),insets:()=>({top:34,foot:34,left:24,right:24}),limit(){G.yaw=Math.min(300,Math.max(60,G.yaw)),G.pitch=Math.min(80,Math.max(-25,G.pitch))},tick(){return Kg!==Ne()&&(Kg=Ne(),Rh()),ms&&ms.good.visible!==$i?(ms.good.visible=$i,ms.bad.visible=!$i,!0):!1},over(){if($i||!ms)return;let n=gs().Spots,e=n.reduce((i,s)=>i+s.Y,0)/n.length,t=[];n.forEach((i,s)=>{let r=Jt(of(i.X,i.Y,i.Z));if(!ct.inside(r)||jt>=0&&jt!==s)return;let a;for(let l=0;l<4;l++){let c=(s+l)%2,h=i.Y>=e==l<2;if(a={x:r.x+(c?-36:36),y:Math.min(G.h-44,Math.max(18,r.y+(h?-44:44)))},!t.some(f=>Math.abs(f.x-a.x)<34&&Math.abs(f.y-a.y)<34))break}t.push(a),ct.line(r,a),ct.dot(r,"dot",3),ct.tag("s"+s,a.x-14,a.y-14,"pin"+(s===jt?" lit":""),`${s+1}`,()=>zs(s===jt?-1:s)).setAttribute("aria-label",i.Name)})}},Kg=Ne()});function s0([n]){Nn(o0),tb();let e=re.lessons.find(t=>t.Id===n);if(e)return Ph(e);oe.level=Math.max(0,[0,1,2].findIndex(t=>re.lessons.some(i=>i.Level===t&&ti(i)<0))),Ch()}function vf(){Vo++,Ee.cable?.dispose(),Ee.kit?.dispose(),Ee.a?.dispose(),Ee.b?.dispose(),Ee.fault?.removeFromParent(),Ee={},oe.hover=-1,ae("wait").hidden=!0}function Ch(){vf(),oe.lesson=null,oe.over=oe.reset=!1,wi("#/learn"),document.title="Learning mode \xB7 Network Anatomy",xs()}function Ph(n){oe.lesson=n,oe.right=0,oe.over=!1,oe.fresh=[],wi("#/learn/"+n.Id),document.title=`${n.Name} \xB7 Learning mode`,r0(0)}async function r0(n){vf(),Object.assign(oe,{i:n,pick:-1,misses:0,done:!1,ok:!1,say:null});let e=qi(),t=Vo;if(xs(),gr())return;ae("wait").hidden=!1;let i=172,s=14;try{if(e.Kind==="Fault"){let r=re.fault[e.Model],a=await uf(e.Model);if(t!==Vo)return;Ee={fault:a,info:r},Et.scene.add(a),a.updateMatrixWorld(!0)}else if(e.Kind==="Compare"){let r=re.cable[e.Model].outerR/1e3,a=re.cable[e.Second].outerR/1e3,o=Math.max(r,a),l=Math.max(.3,o*9),c=(r+a)*.5+o*.45,h=(f,u)=>{let m=re.cable[f].spec.Layers.length,p=new Hi(f,l,(l-o*1.6)/Math.max(5,m-1));return p.cap.visible=!1,p.root.position.y=u,p.setPeel(m-1),Et.scene.add(p.root),p.root.updateMatrixWorld(!0),p};Ee={a:h(e.Model,c),b:h(e.Second,-c),len:l,r:o,gap:c},[i,s]=[-38,12]}else if(re.cable[e.Model]){let r=new Hi(e.Model);Ee={cable:r,ground:null},r.setPeel(e.Whole?0:r.n-1),Et.scene.add(r.root),r.root.updateMatrixWorld(!0),[i,s]=[-48,20]}else{let r=await Ls.make(e.Model);if(t!==Vo)return;let a=re.item[e.Model];Ee={kit:r},r.setApart(e.Whole?0:r.count),Et.scene.add(r.root),r.root.updateMatrixWorld(!0),[i,s]=[a.ViewYaw,a.ViewPitch]}}catch{t===Vo&&(ae("wait").textContent="That model could not be loaded. Check the connection and try again.");return}ae("wait").hidden=!0,ae("wait").textContent="Loading\u2026",Mi(i,s),Si(),Wn(),xs()}function Ho(n){let e=qi();oe.done||oe.over||!e.Options||n>=e.Options.length||(oe.pick=n,xf(n===e.Answer,n===e.Answer?"That\u2019s right.":"Not that one."))}function xf(n,e,t){oe.done=!0,oe.ok=n||!!t,oe.say=e,n&&oe.right++,oe.hover=-1,xs(),ae("right").querySelector(".go")?.scrollIntoView({block:"nearest"})}function a0(n,e,t){if(oe.done||oe.over)return;if(n===qi().Target)return xf(oe.misses===0,"That\u2019s right.",!0);oe.misses++;let i=`That\u2019s the ${Pn(e)}. ${t}`;oe.misses>=3?xf(!1,i):(oe.say=i,xs())}function _f(){if(!oe.done||oe.over)return;if(oe.i+1<oe.lesson.Tasks.length)return r0(oe.i+1);let n=re.milestones.map((e,t)=>Ra(t));oe.right>ti(oe.lesson)&&(Ca[oe.lesson.Id]=oe.right,i0()),oe.fresh=re.milestones.filter((e,t)=>Ra(t)&&!n[t]),oe.over=!0,xs()}function xs(){let n=()=>Mt(yt(Kt())),e=oe.lesson;if(document.body.classList.toggle("whole",!e),ae("gl").style.visibility=gr()?"hidden":"",ae("foot").replaceChildren(),!e)return ib(n);ae("panel").replaceChildren();let t=qi(),i=e.Tasks.length;if(xi(e.Name,null,0,null,n),ae("head").lastChild.before(A("div.progress",{role:"img","aria-label":`Question ${oe.i+1} of ${i}`},e.Tasks.map((s,r)=>A("i"+(r<oe.i||r===oe.i&&oe.done?".done":r===oe.i?".now":""))),A("span",{},`${oe.i+1} of ${i}`))),ut(ae("cover"),gr()&&A("div.sheet",{html:wh(t.System,t.Case,oe.done?t.Target:null,oe.done,Ne()),onclick:s=>{if(t.Kind!=="TapEarth"||oe.done)return;let r=Eh(s.currentTarget.firstChild,s),a=bh(r.p,t.System,r.reach);if(a){let o=nb(a);a0(a,o.Name,o.About+(o[t.System]?" "+o[t.System]:""))}}}),gr()?us("Simplified, single phase."):t.Kind==="Compare"&&us("Both to the same scale.")),oe.over){let s=gf(e,oe.right),r=re.lessons[re.lessons.indexOf(e)+1];ir("over",A("h2",{},"Lesson finished"),pd(s),A("p",{},`${oe.right} of ${i} right first time.`+(s===3?" Full marks.":" Get them all for three stars.")),oe.fresh.map(a=>zi("Milestone: "+a.Name,a.About+".",".copper")),r&&A("button.main.wide.go",{onclick:()=>Ph(r)},"Next lesson: "+r.Name),A("button.wide",{onclick:()=>Ph(e)},"Do this one again"),A("button.wide",{onclick:Ch},"All lessons"))}else ir(`${e.Id}${oe.i}${oe.done}`,A("h2",{},t.Ask),!t.Options&&!oe.done&&A("p.small",{},`${Qn()} it ${gr()?"on the diagram.":"on the model. Drag to turn it."}`),t.Options&&A("div.options",{},t.Options.map((s,r)=>A("button.option"+(oe.done&&r===t.Answer?".right":oe.done&&r===oe.pick?".wrong":""),{"data-k":"o"+r,disabled:oe.done,onclick:()=>Ho(r)},A("b.mark",{},`${r+1}`),A("span",{},s)))),A("div",{"aria-live":"polite"},oe.done?zi(oe.ok?oe.misses?"Found it":"That\u2019s right":"Not quite",(oe.ok||t.Options?"":oe.say+" It\u2019s lit up for you now. ")+t.Why,oe.ok?".ok":".warm"):oe.say&&zi("Not that one: try again",oe.say,".warm")),oe.done&&A("button.main.wide.go",{"data-k":"next",onclick:_f},oe.i+1<i?["Next",Ke("shut")]:"Finish"),A("button.link",{onclick:Ch},"All lessons"));ot()}function ib(n){let e=re.lessons,t=e.filter(r=>ti(r)>=0).length,i=e.reduce((r,a)=>r+gf(a,ti(a)),0),s=e.length*3;xi("Learning mode",re.levels,oe.level,r=>{oe.level=r,oe.reset=!1,xs()},n),ae("cover").replaceChildren(),ae("right").replaceChildren(),ut(ae("panel"),A("div.lessons",{},A("p",{},"Learn on the models themselves: find the layer, name the part, read the diagram. A wrong answer is always explained."),A("div.total",{},A("progress",{value:i,max:s,"aria-label":"Stars earned"}),A("span",{},`${t} of ${e.length} lessons, ${i} of ${s} stars`)),A("div.grid",{},e.filter(r=>r.Level===oe.level).map(r=>A("button.lesson",{"data-k":r.Id,onclick:()=>Ph(r)},A("h3",{},r.Name),A("p",{},r.About),A("span.best",{},pd(gf(r,ti(r))),ti(r)<0?`${r.Tasks.length} tasks`:`Best: ${ti(r)} of ${r.Tasks.length}`),A("strong",{},ti(r)<0?"Start":"Do it again")))),A("h3.sec",{},"Milestones"),A("div.grid",{},re.milestones.map((r,a)=>A("div.milestone"+(Ra(a)?".got":""),{},Ke(Ra(a)?"starOn":"star",Ra(a)?"gold":""),A("span",{},r.Name,A("small",{},Ra(a)?"Earned":r.About))))),A("p.note",{},"Your progress is kept on this device only."),t>0&&A("button.link",{"data-k":"reset",onclick:()=>{oe.reset&&(Ca={},i0()),oe.reset=!oe.reset,xs()}},oe.reset?"Clear all my progress? Press again to confirm":"Clear my progress")))}var n0,oe,Ca,Ee,Vo,tb,i0,ti,gf,Ra,qi,gr,nb,e0,o0,t0,l0=Vt(()=>{Cn();Hn();sh();ah();mf();Os();Vi();ef();ps();dr();n0="NetworkAnatomy.Learning",oe={lesson:null,i:0,pick:-1,misses:0,right:0,done:!1,ok:!1,say:null,over:!1,level:0,reset:!1,fresh:[],hover:-1},Ee={},Vo=0,tb=()=>{Ca={};for(let n of ia.get(n0).split(",")){let[e,t]=n.split(":");re.lessons.some(i=>i.Id===e)&&t>=0&&(Ca[e]=+t)}},i0=()=>ia.set(n0,Object.entries(Ca).map(n=>n.join(":")).join(",")),ti=n=>Ca[n.Id]??-1,gf=(n,e)=>{let t=n.Tasks.length;return e<0?0:e>=t?3:e*4>=t*3?2:1},Ra=n=>{let e=re.lessons;return[e.some(t=>ti(t)>=0),e.some(t=>ti(t)>=t.Tasks.length),...[0,1,2].map(t=>e.filter(i=>i.Level===t).every(i=>ti(i)>=0)),e.every(t=>ti(t)>=t.Tasks.length)][n]},qi=()=>oe.lesson.Tasks[oe.i],gr=()=>!oe.lesson||/Earth/.test(qi().Kind),nb=n=>re.earthing.items.find(e=>e.Id===n);e0=()=>{let n=qi();return n.Target?Ee.cable?Ee.cable.spec.Layers.findIndex(e=>e.Name===n.Target):Ee.kit?Ee.kit.parts.findIndex(e=>e.group===n.Target):-1:-1};o0={slow:2.2,get flat(){return gr()},modal:()=>ae("dialog").open,leave(){vf(),oe.lesson=null,ae("panel").replaceChildren()},key(n){let e={Escape:()=>oe.lesson?Ch():Mt(yt(Kt())),...oe.lesson&&{" ":_f,Enter:_f,1:()=>Ho(0),2:()=>Ho(1),3:()=>Ho(2),r:()=>Mi(G.fitYaw,G.fitPitch),f:()=>Mi(G.fitYaw,G.fitPitch)}}[n];return e?.(),!!e},frame(){let n=(e,t,i)=>new N(e,t,i);if(Ee.fault)return df(Ee.info);if(Ee.a){let e=Ee.gap+Ee.a.R,t=-Ee.gap-Ee.b.R;return{at:n(Ee.len/2,(e+t)/2,0),half:n(Ee.len/2,(e-t)/2,Ee.r)}}if(Ee.cable){let e=Ee.cable,t=Math.min(1,e.peel)*(e.n-1)*e.step+Math.min(.16,Math.max(.07,e.R*6));return{at:n(t/2,0,0),half:n(t/2,e.R,e.R)}}return Ee.kit?Ee.kit.apart>1?Ee.kit.frame:Ee.kit.unit:{at:n(0,0,0),half:n(.1,.1,.1)}},ground(){if(Ee.fault)return ff(Ee.info);if(Ee.a)return{at:new N(Ee.len/2,-Ee.gap-Ee.b.R+.02,0),half:new N(Ee.len/2,.02,Ee.r)};if(Ee.kit){let n=o0.frame(),e=n.at.y+n.half.y,t=Math.min(Ee.kit.foot,e-.01);return{at:new N(n.at.x,(e+t)/2,n.at.z),half:new N(n.half.x,(e-t)/2,n.half.z)}}},insets:()=>({top:Ne()?30:60,foot:34,left:30,right:30}),limit(){G.pitch=Math.min(80,Math.max(-25,G.pitch))},tick(){if(t0!==Ne()&&(t0=Ne(),xs()),!oe.lesson)return!1;let n=oe.done?e0():qi().Kind==="Tap"&&!oe.over?oe.hover:-1,e=Ee.lit;return Ee.lit=n,Ee.cable?.light(n),Ee.kit?.light(n>=0?Ee.kit.parts[n].group:null),e!==n},hover(n,e){if(!oe.lesson||oe.done||qi().Kind!=="Tap"||!(Ee.cable||Ee.kit))return!1;let t=n<0?-1:(Ee.cable||Ee.kit).pick(or(n,e)),i=oe.hover;return oe.hover=t,t!==i},press(n,e){if(!oe.lesson||oe.over||oe.done)return;let t=qi();if(t.Kind==="Compare"&&Ee.a){let a=Jt(Ee.a.root.position.clone().setX(Ee.len/2)).y,o=Jt(Ee.b.root.position.clone().setX(Ee.len/2)).y;Math.min(Math.abs(e-a),Math.abs(e-o))<Math.abs(a-o)/2&&Ho(Math.abs(e-a)<Math.abs(e-o)?0:1);return}if(t.Kind!=="Tap"||!(Ee.cable||Ee.kit))return;let i=(Ee.cable||Ee.kit).pick(or(n,e));if(i<0)return;let s=Ee.cable?Ee.cable.spec.Layers[i]:Ee.kit.parts[i],r=Ee.cable?s.Name:s.group;a0(r,r,Ee.cable?s.About:s.about)},over(){if(gr())return;let n=qi();if(n.Kind==="Pin"||oe.done&&n.Kind==="Tap"){let e=e0();if(e<0)return;let t=Jt(Ee.cable?Ee.cable.bared(e,G.now.position):Ee.kit.centre(e));if(oe.done)return ct.name("t",t,n.Target,!0);let i={x:t.x+30,y:t.y-52};ct.line(t,i),ct.dot(t,"dot lit",5),ct.tag("q",i.x-15,i.y-15,"pin big","?")}if(Ee.a)for(let[e,t]of[[Ee.a,"A"],[Ee.b,"B"]]){let i=Jt(new N(Ee.len*.96,e.root.position.y+e.R,0));ct.tag(t,Math.min(G.w-36,Math.max(4,i.x-16)),Math.min(G.h-36,Math.max(4,i.y-34)),"pin big",t)}}},t0=Ne()});function c0(){Nn(ab),document.title="How electricity works \xB7 Network Anatomy",document.body.classList.add("whole"),ae("gl").style.visibility="hidden",Xo=Math.min(760,innerWidth)-48,h0(),ae("panel").scrollTop=0,ot()}function h0(){xi("How electricity works",null,0,null,()=>Mt(yt(Kt()))),ut(ae("panel"),A("article.essay",{},A("p.small",{},ob),sb.map(([n,e,t])=>{let i=t&&rb[t](Xo);return[A("h2",{},n),A("p",{},e),i&&A("figure",{},A("div",{html:`<svg viewBox="0 0 ${Xo} ${i[0]}" role="img" aria-label="${i[3]}">${i[1]}</svg>`}),i[2].length>0&&A("figcaption",{},i[2].map(([s,r])=>A("span",{},A("i",{style:`background:${r}`}),s))))]}),A("p.note",{},lb)))}var sb,_s,Pa,Vs,Go,La,Ih,Ia,Ut,Sn,Lh,Wo,Nh,Dh,rb,ab,Xo,ob,lb,u0=Vt(()=>{Vi();Os();ps();sb=[["Voltage, current and power",'Voltage (volts, V) is the push that drives electricity round a circuit; current (amps, A) is how much flows. Every conductor resists the flow a little (its resistance, in ohms). Power, the rate energy is used, is voltage times current: a 3 kW kettle on 230 V draws about 13 A. Energy is power over time: that kettle for 20 minutes uses 1 kWh, one "unit" on a bill.',""],["Alternating current and three phases","The supply is alternating current: the voltage swings positive and negative 50 times a second (50 Hz). 230 V is its effective value; the peaks reach about 325 V. The network carries three phases, each a third of a cycle behind the last. Between a phase and neutral there are 230 V; between two phases, 400 V. Houses usually take one phase, and the services along a street are shared out across all three so the load stays balanced: when it is, the currents cancel in the neutral.","phases"],["Why the voltage is stepped up","Power lost as heat in a cable goes with the square of the current. Carrying the same power at a higher voltage needs far less current, so far less is lost: that's why power is moved long distances at 400 kV or 132 kV and only stepped down to 400/230 V in the last few hundred metres to the property.","current"],["Heat: what limits a cable or a transformer","Current heats the conductor, and the heat has to escape through the insulation into the ground or the air. Each cable has a maximum conductor temperature (90 \xB0C for XLPE, the insulation in Waveform; 70 \xB0C for PVC), and its current rating is the current that keeps it there. That rating depends on how easily the heat gets away: a cable in a duct, deep in dry ground or bunched with others is rated lower. Because heating goes with the square of the current, a 25% overload makes about 56% more heat. Transformers are the same: their windings and oil warm up with load, and their size (in kVA) is what they can carry without overheating; their large mass means they can ride a short peak.","heat"],["Load through the day, and diversity",`Homes don't all use their peak at once, so a main is sized for the street's combined ("after diversity") demand, not every house's maximum added up. The peak comes on winter evenings. Heat pumps and EV chargers add a lot of load, and they're less diverse: on a cold evening many run at the same time, and EVs often charge together after people get home. That can push a main or a substation past its rating.`,"day"],["Voltage along a main","Current flowing along a cable loses a little voltage on the way, so the voltage falls towards the end of a main, most of all at the evening peak. Rooftop solar on a sunny, quiet day does the reverse: it pushes current back up the main and raises the voltage. The supply to a house must stay within 230 V +10% / -6% (253 V to 216.2 V, from the ESQCR), so voltage can limit a long main before heat does. The substation transformer's taps set the starting voltage.","voltage"],["Thermal reinforcement","When a cable or transformer would run hotter than its rating (or the voltage would go out of limits) the network is reinforced. Typical ways: swap the substation transformer for a larger one; lay a larger cable, or a second one, and split the load between them; add a new substation and feed part of the area from it; move services between phases to balance the load; or move load between substations at link boxes and pillars. Increasingly, networks also use flexibility: paying customers to shift demand, or smart EV charging, to keep the peak below the rating instead of digging.",""],["Fault level","If a phase touches neutral, earth or another phase, a very large current flows: the fault current. All that limits it is the impedance of everything between the fault and the source: the transformer, and every metre of cable. So it's highest at the substation's LV board, where it can be tens of thousands of amps, and falls away along the main. The fault level is the largest current that could flow at a point (its prospective fault current). For a single-phase house supply, networks are designed for at most 16 kA at the cut-out.","fault"],["Why fault level matters both ways","Too high: every fuse, switch and circuit breaker must be able to break the largest fault current safely, and cables and joints must survive the forces and heat until it clears. Adding generation (solar farms, batteries, large motors) or joining networks together raises fault levels, and where they'd exceed equipment ratings the network has to be reinforced or the fault current limited. Too low: at the end of a long main the fault current may be small, so a fuse takes longer to blow; the cable's impedance has to be kept low enough that a fault still clears quickly. That's one reason long rural mains get larger cables or extra substations.",""],["Overhead lines","A bare overhead conductor is cooled by the air and the wind, so it can carry more current than a buried cable of the same size, but it's exposed. Most faults on overhead lines are transient: a branch blown against the line, a bird, or a lightning surge flashing over an insulator. Once the current is cut for a moment the cause has often gone, so lines are protected by auto-reclosers that open and then try again, and stay open only if the fault is still there. Heat matters here too: a conductor expands as it warms, so a heavily loaded line on a hot, still day sags lower. Lines must stay above legal minimum heights (set in the ESQCR) and clear of trees, so sag is one of the things that limits how much an overhead line can carry, and trees near lines are cut back regularly.","sag"]],_s="#eb5240",Pa="#f29e33",Vs="#4db3f2",Go="#4dc766",La="#bfc7d1",Ih=["#c77838","#ebebeb","#8c949e"],Ia=(n,e,t=2.5)=>`<polyline points="${n.map(i=>i.map(s=>s.toFixed(1)).join()).join(" ")}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linejoin="round"/>`,Ut=(n,e,t,i="middle")=>`<text x="${n}" y="${e}" text-anchor="${i}">${t}</text>`,Sn=(n,e,t,i,s,r=1,a="")=>`<path d="M${n} ${e}L${t} ${i}" stroke="${s}" stroke-width="${r}" ${a&&`stroke-dasharray="${a}"`}/>`,Lh=(n,e,t,i,s)=>`<rect x="${n}" y="${e}" width="${t}" height="${i}" fill="${s}" rx="2"/>`,Wo=(n,e)=>Array.from({length:n+1},(t,i)=>e(i/n)),Nh=(n,e,t,i)=>Sn(n,e,n,i,La,1.5)+Sn(n,i,n+t,i,La,1.5),Dh="#ffffff18",rb={phases(n){let t=n-64-16,i=14,s=164,r=(i+s)/2,a=(s-i)/2-4;return[190,Sn(64,r,64+t,r,Dh)+Nh(64,i,t,s)+Ut(58,i+10,"+325 V","end")+Ut(58,r+4,"0 V","end")+Ut(58,s-2,"-325 V","end")+[0,1,2].map(o=>Ia(Wo(160,l=>[64+l*t,r-a*Math.sin(4*Math.PI*l-o*2*Math.PI/3)]),Ih[o],2)).join("")+Sn(64+t/2,s-4,64+t/2,s+4,La,1.5)+Ut(64+t/2,s+19,"20 ms")+Ut(64+t,s+19,"40 ms","end"),[["L1 (brown)",Ih[0]],["L2 (black, drawn white)",Ih[1]],["L3 (grey)",Ih[2]]],"Three phases of alternating voltage over two cycles, each a third of a cycle behind the last."]},current(n){let t=n-70-76;return[156,Sn(70,8,70,136,La,1.5)+[["400 V",1443],["11 kV",52],["33 kV",17.5],["132 kV",4.4]].map(([i,s],r)=>{let a=14+r*31,o=Math.max(3,t*s/1443);return Lh(71,a,o,19,r?Vs:Pa)+Ut(62,a+14,i,"end")+Ut(70+o+8,a+14,`${s>=100?Math.round(s):s} A`,"start")}).join("")+Ut(n/2,152,"Current to carry 1 MW (illustrative)"),[],"The current to carry one megawatt: 1443 amps at 400 volts, 52 at 11 kV, 17.5 at 33 kV and 4.4 at 132 kV."]},heat(n){let t=n-62-14,i=14,s=166,r=o=>s-(s-i)*o/140,a=t/4;return[190,[0,30,60,90,120].map(o=>Sn(62,r(o),62+t,r(o),Dh)+Ut(56,r(o)+4,`${o} \xB0C`,"end")).join("")+Nh(62,i,t,s)+[.5,.75,1,1.25].map((o,l)=>{let c=15+75*o*o;return Lh(62+a*(l+.25),r(c),a/2,s-r(c),c>90.5?_s:c>70?Pa:Vs)+Ut(62+a*(l+.5),r(c)-6,`${Math.round(c)} \xB0C`)+Ut(62+a*(l+.5),s+18,`${o*100}%${n>480?" load":""}`)}).join("")+Sn(62,r(90),62+t,r(90),_s,2,"6 4")+Ut(68,r(90)-6,"XLPE limit 90 \xB0C","start"),[],"Conductor temperature rises with the square of the load: past 100% load it goes over the 90 \xB0C limit for XLPE."]},day(n){let t=n-52-22,i=14,s=180,r=p=>s-(s-i)*Math.min(p,1.5)/1.5,a=(p,x,d)=>Math.exp(-((p-x)**2)/(2*d*d)),o=p=>.3+.2*a(p,8,1.5)+.12*a(p,13,3)+.5*a(p,18.3,2),l=p=>o(p)*1.25+.22*a(p,7.5,2)+.45*a(p,20,2.3)+.25*a(p,2,2.5)+.25*a(p,26,2.5),c=p=>Wo(96,x=>[52+x*t,r(p(x*24))]),h=c(l),f=Wo(96,p=>l(p*24)>1),u=f.indexOf(!0),m=f.lastIndexOf(!0);return[206,[.5,1].map(p=>Sn(52,r(p),52+t,r(p),Dh)+Ut(46,r(p)+4,`${p*100}%`,"end")).join("")+Nh(52,i,t,s)+Sn(52,r(1),52+t,r(1),_s,2,"6 4")+Ut(58,r(1)-6,"Rating of the main","start")+Ia(c(o),Vs)+Ia(h,Pa)+Ia(h.slice(u,m+1),_s)+[0,6,12,18,24].map(p=>Ut(52+t*p/24,s+19,`${`${p}`.padStart(2,0)}:00`)).join(""),[["Today",Vs],["With heat pumps and EVs",Pa],["Over the rating",_s]],"A street\u2019s load through a winter day. With heat pumps and electric cars the evening peak goes over the main\u2019s rating."]},voltage(n){let t=n-56-14,i=14,s=174,r=a=>s-(s-i)*(a-205)/57;return[198,`<rect x="56" y="${r(253)}" width="${t}" height="${r(216.2)-r(253)}" fill="${Go}" opacity=".12"/>`+[[253,"253 V"],[216.2,"216 V"]].map(([a,o])=>Sn(56,r(a),56+t,r(a),Go,1.5)+Ut(50,r(a)+4,o,"end")).join("")+Sn(56,r(230),56+t,r(230),Dh)+Ut(50,r(230)+4,"230 V","end")+Nh(56,i,t,s)+[[241,Vs],[214,_s],[255,Pa]].map(([a,o])=>Ia(Wo(40,l=>[56+l*t,r(244+(a-244)*(2*l-l*l))]),o)).join("")+Ut(36,s+19,"Substation","start")+Ut(56+t,s+19,"End of the main","end"),[["Light load",Vs],["Winter evening peak",_s],["Sunny day, lots of solar",Pa],["Legal range",Go]],"Voltage along a main: it falls at the evening peak and rises on a sunny day with lots of solar, and can leave the legal range either way."]},fault(n){let t=(n-24)/3,i=n<480;return[i?186:168,Sn(12,142,n-12,142,La,1.5)+[["At the substation\u2019s LV board","tens of kA",1,"#eb5240",["At the","substation\u2019s","LV board"]],["Partway along the main","a few kA",.3,"#7c96bd",["Partway along","the main"]],["End of a long main","about 1 kA",.06,"#57ade7",["End of a","long main"]]].map(([s,r,a,o,l],c)=>{let h=12+t*c,f=Math.max(4,104*a);return Lh(h+t*.3,142-f,t*.4,f,o)+Ut(h+t/2,142-f-7,r)+(i?l.map((u,m)=>Ut(h+t/2,158+m*14,u)).join(""):Ut(h+t/2,160,s))}).join(""),[],"Fault current is highest at the substation, tens of kiloamps, and falls away along the main to about one kiloamp at the end of a long one."]},sag(n){let s=n-40,r=124;return[152,Sn(8,140,n-8,140,"#735938",3)+[40,s].map(a=>Lh(a-4,16,8,r,"#664729")+Sn(a-22,22,a+22,22,La,3)).join("")+Sn(50,140-r*.32,s-10,140-r*.32,Go,2,"6 4")+[[.22,Vs],[.52,_s]].map(([a,o])=>Ia(Wo(60,l=>[40+(s-40)*l,22+r*a*4*l*(1-l)]),o)).join(""),[["Cold day, light load",Vs],["Hot, still day, heavy load",_s],["Minimum height",Go]],"An overhead line sags lower on a hot, still day with a heavy load, closer to its minimum height."]}},ab={flat:!0,frame:()=>({at:{x:0},half:{x:1}}),paint:()=>!1,key(n){return n!=="Escape"?!1:(Mt(yt(Kt())),!0)},tick(){let n=Math.min(760,innerWidth)-48;return n!==Xo&&(Xo=n,h0()),!1},leave(){ae("panel").replaceChildren(),document.body.classList.remove("whole")}};ob="The ideas behind the network: what voltage and current are, why cables get hot, and what happens in a fault. Simplified; the charts are illustrative.",lb="Written from public information from the network operators, the Energy Networks Association and the Electricity Safety, Quality and Continuity Regulations (ESQCR). Figures and charts are illustrative and vary with the network; they aren't design values."});var cb={};var d0=Vt(()=>{ps();Ng();Bg();Jg();mf();l0();u0();xr("compare",Rg);xr("tour",Fg);xr("earthing",Zg);xr("faults",jg);xr("learn",s0);xr("electricity",c0)});function Mt(n){location.hash===n?yf():location.hash=n}function yf(){let[n,e]=location.hash.replace(/^#\/?/,"").split("?"),[t,...i]=n.split("/").map(decodeURIComponent),s=new URLSearchParams(e||"");if(ae("dialog").open&&ae("dialog").close(),!f0)for(let r of["head","left","right","foot","panel"])document.body.dataset.mode!==(Uh[t]?t:"inspect")&&ae(r).replaceChildren();if(document.body.classList.remove("nolist","noinfo"),f0=!1,Uh[t]){ae("wait").hidden=!0,ae("tip").hidden=!0,document.body.dataset.mode=t,Uh[t](i,s);return}ug(re.entry[t]?t:Kt(),+s.get("step")||0)}var Uh,f0,wi,Kt,xr,ps=Vt(()=>{Hn();Vi();dr();Uh={},f0=!0;wi=n=>history.replaceState(null,"",n),Kt=()=>hg()||"waveform-300-3c";xr=(n,e)=>{Uh[n]=e};(async()=>{try{await Lm()}catch{ae("wait").textContent="The library could not be loaded. Check the connection and reload the page.";return}await Promise.resolve().then(()=>(d0(),cb)),addEventListener("hashchange",yf),yf(),document.body.classList.add("ready")})()});ps();export{Mt as go,Kt as last,wi as note,xr as room};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
