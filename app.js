var Nt=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};function Y0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function J0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function $a(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function om(){let n=$a("canvas");return n.style.display="block",n}function sd(...n){let e="THREE."+n.shift();zr?zr("log",e,...n):console.log(e,...n)}function lm(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ve(...n){n=lm(n);let e="THREE."+n.shift();if(zr)zr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Oe(...n){n=lm(n);let e="THREE."+n.shift();if(zr)zr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Fi(...n){let e=n.join(" ");e in Qf||(Qf[e]=!0,Ve(...n))}function cm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function ea(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function rd(n,e){return(n%e+e)%e}function K0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function j0(n,e,t){return n!==e?(t-n)/(e-n):0}function Ga(n,e,t){return(1-t)*n+t*e}function Q0(n,e,t,i){return Ga(n,e,1-Math.exp(-t*i))}function ex(n,e=1){return e-Math.abs(rd(n,e*2)-e)}function tx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function nx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function ix(n,e){return n+Math.floor(Math.random()*(e-n+1))}function sx(n,e){return n+Math.random()*(e-n)}function rx(n){return n*(.5-Math.random())}function ax(n){n!==void 0&&(ep=n);let e=ep+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ox(n){return n*Ha}function lx(n){return n*Vr}function cx(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function hx(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function _o(n){return Math.pow(2,Math.floor(Math.log2(n)))}function ux(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),d=r((e-i)/2),u=a((e-i)/2),g=r((i-e)/2),p=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*d,l*u,o*c);break;case"YZY":n.set(l*u,o*h,l*d,o*c);break;case"ZXZ":n.set(l*d,l*u,o*h,o*c);break;case"XZX":n.set(o*h,l*p,l*g,o*c);break;case"YXY":n.set(l*g,o*h,l*p,o*c);break;case"ZYZ":n.set(l*p,l*g,o*h,o*c);break;default:Ve("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ad(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function um(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=ad(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function dm(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=ad(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}function dx(){let n={enabled:!0,workingColorSpace:gi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ut&&(s.r=rs(s.r),s.g=rs(s.g),s.b=rs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ut&&(s.r=Fr(s.r),s.g=Fr(s.g),s.b=Fr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Si?Xa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[gi]:{primaries:e,whitePoint:i,transfer:Xa,toXYZ:np,fromXYZ:ip,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:i,transfer:ut,toXYZ:np,fromXYZ:ip,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),n}function rs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Fr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function su(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?zl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}function cu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function xu(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){tr.fromArray(n,r);let o=s.x*Math.abs(tr.x)+s.y*Math.abs(tr.y)+s.z*Math.abs(tr.z),l=e.dot(tr),c=t.dot(tr),h=i.dot(tr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function Cx(n,e,t,i,s,r,a,o){let l;if(e.side===_n?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===_i,o),l===null)return null;bl.copy(o),bl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(bl);return c<t.near||c>t.far?null:{distance:c,point:bl.clone(),object:n}}function wl(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,gl),n.getVertexAttribute("position",l,xl),n.getVertexAttribute("position",c,_l);let h=Cx(n,e,t,i,gl,xl,_l,xp);if(h){let d=new N;Ya.getBarycoord(xp,gl,xl,_l,d),s&&(n.getVertexAttribute("uv",o,vl),n.getVertexAttribute("uv",l,yl),n.getVertexAttribute("uv",c,Ml),h.uv=new Xe().addScaledVector(vl,d.x).addScaledVector(yl,d.y).addScaledVector(Ml,d.z)),r&&(n.getVertexAttribute("uv1",o,vl),n.getVertexAttribute("uv1",l,yl),n.getVertexAttribute("uv1",c,Ml),h.uv1=new Xe().addScaledVector(vl,d.x).addScaledVector(yl,d.y).addScaledVector(Ml,d.z)),a&&(n.getVertexAttribute("normal",o,pp),n.getVertexAttribute("normal",l,mp),n.getVertexAttribute("normal",c,gp),h.normal=new N().addScaledVector(pp,d.x).addScaledVector(mp,d.y).addScaledVector(gp,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new N,materialIndex:0};Ya.getNormal(gl,xl,_l,u.normal),h.face=u,h.barycoord=d}return h}function cr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(vp(s))s.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(vp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function hn(n){let e={};for(let t=0;t<n.length;t++){let i=cr(n[t]);for(let s in i)e[s]=i[s]}return e}function vp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Ix(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ld(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}function Nr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Tl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function pm(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Dx(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Ux(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=pm(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Dx(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function yp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Mp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}function Ap(n,e){return n.distance-e.distance}function Pu(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Pu(r[a],e,t,!0)}}function ud(n,e,t,i){let s=Wx(i);switch(t){case Ku:return n*e;case Qu:return n*e/s.components*s.byteLength;case uc:return n*e/s.components*s.byteLength;case Ds:return n*e*2/s.components*s.byteLength;case dc:return n*e*2/s.components*s.byteLength;case ju:return n*e*3/s.components*s.byteLength;case Mi:return n*e*4/s.components*s.byteLength;case fc:return n*e*4/s.components*s.byteLength;case ho:case uo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case fo:case po:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case mc:case xc:return Math.max(n,16)*Math.max(e,8)/4;case pc:case gc:return Math.max(n,8)*Math.max(e,8)/2;case _c:case vc:case Mc:case Sc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case yc:case mo:case bc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ec:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Tc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Rc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Cc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ic:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Lc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Dc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Uc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Fc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Oc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case kc:case Bc:case zc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Vc:case Hc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case go:case Gc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Wx(n){switch(n){case Ln:case qu:return{byteLength:1,components:1};case Qr:case Yu:case yi:return{byteLength:2,components:1};case cc:case hc:return{byteLength:2,components:4};case vi:case lc:case Nn:return{byteLength:4,components:1};case Zu:case Ju:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var Rp,Lu,Cp,rr,Pp,Kr,_i,_n,In,ar,jr,Nu,Du,Uu,Ip,or,Lp,Np,Dp,Up,Fp,Op,kp,Bp,Fu,Ou,zp,Vp,Hp,Gp,Wp,Xp,$p,qp,Yp,Ll,Nl,Dl,Rs,Ul,Fl,Or,Ol,ku,Zp,Jp,zi,Bu,zu,Vu,Hu,oo,Gu,Wu,Xu,cs,Ns,lo,co,kr,Ui,kl,Pt,oc,$u,tn,Kp,hs,Ln,qu,Yu,Qr,lc,vi,Nn,yi,cc,hc,lr,Zu,Ju,Ku,ju,Mi,Oi,Vi,Qu,uc,Ds,dc,fc,ho,uo,fo,po,pc,mc,gc,xc,_c,vc,yc,Mc,Sc,mo,bc,wc,Ec,Tc,Ac,Rc,Cc,Pc,Ic,Lc,Nc,Dc,Uc,Fc,Oc,kc,Bc,zc,Vc,Hc,go,Gc,Wa,Bl,Pl,wu,Eu,Tu,Au,jp,xo,Qp,Si,Xt,gi,Xa,ut,Il,em,tm,nm,im,ed,sm,rm,td,nd,am,id,ti,Br,Z0,Qf,zr,hm,ki,on,ep,Ha,Vr,od,Xe,Rn,N,nu,tp,Ge,iu,np,ip,st,br,zl,fx,Hr,px,ru,Cn,mt,Vl,gn,qa,Hl,ft,wr,di,mx,gx,ws,rl,Vn,sp,rp,as,Gr,xx,ap,Er,es,al,ka,_x,vx,op,lp,cp,hp,yx,Tr,au,ou,lu,Wn,$t,Mx,Wr,fm,fi,Qs,qe,ln,Xr,pi,ts,hu,ns,Ar,Rr,up,uu,du,fu,pu,mu,gu,Ya,xn,is,mi,ol,Cr,Pr,Ir,Es,Ts,er,Ba,ll,cl,tr,Sx,Vt,hl,bx,mn,Za,Ja,Ht,wx,za,_u,$r,Ex,ei,vu,Lr,Hn,Va,Ni,ul,dl,Pn,yu,Tx,Ax,Gn,Rx,Bi,ss,Mu,fl,pl,Ka,Gl,dp,nr,ml,fp,gl,xl,_l,pp,mp,gp,vl,yl,Ml,Su,Sl,xp,bl,Ft,qr,ir,Px,El,Cs,_p,Wl,ja,xi,Qa,eo,Yr,to,os,no,Wc,Lx,Nx,cn,Xl,Zr,io,$l,ql,Ps,Yl,Zl,Jl,Kl,Xn,Is,jl,Ql,ec,so,Ls,tc,nc,mm,ic,sc,bu,Sp,bp,rc,Al,Rl,Di,ro,As,wp,Ep,pn,ls,Ru,sr,Dr,Ur,Jr,ac,cd,Fx,hd,Ox,kx,Bx,zx,Vx,Hx,Gx,Cl,Cu,wt,jb,Tp,ao,Iu,dd=Nt(()=>{Rp=0,Lu=1,Cp=2,rr=1,Pp=2,Kr=3,_i=0,_n=1,In=2,ar=0,jr=1,Nu=2,Du=3,Uu=4,Ip=5,or=100,Lp=101,Np=102,Dp=103,Up=104,Fp=200,Op=201,kp=202,Bp=203,Fu=204,Ou=205,zp=206,Vp=207,Hp=208,Gp=209,Wp=210,Xp=211,$p=212,qp=213,Yp=214,Ll=0,Nl=1,Dl=2,Rs=3,Ul=4,Fl=5,Or=6,Ol=7,ku=0,Zp=1,Jp=2,zi=0,Bu=1,zu=2,Vu=3,Hu=4,oo=5,Gu=6,Wu=7,Xu=300,cs=301,Ns=302,lo=303,co=304,kr=1e3,Ui=1001,kl=1002,Pt=1003,oc=1004,$u=1005,tn=1006,Kp=1007,hs=1008,Ln=1009,qu=1010,Yu=1011,Qr=1012,lc=1013,vi=1014,Nn=1015,yi=1016,cc=1017,hc=1018,lr=1020,Zu=35902,Ju=35899,Ku=1021,ju=1022,Mi=1023,Oi=1026,Vi=1027,Qu=1028,uc=1029,Ds=1030,dc=1031,fc=1033,ho=33776,uo=33777,fo=33778,po=33779,pc=35840,mc=35841,gc=35842,xc=35843,_c=36196,vc=37492,yc=37496,Mc=37488,Sc=37489,mo=37490,bc=37491,wc=37808,Ec=37809,Tc=37810,Ac=37811,Rc=37812,Cc=37813,Pc=37814,Ic=37815,Lc=37816,Nc=37817,Dc=37818,Uc=37819,Fc=37820,Oc=37821,kc=36492,Bc=36494,zc=36495,Vc=36283,Hc=36284,go=36285,Gc=36286,Wa=2300,Bl=2301,Pl=2302,wu=2303,Eu=2400,Tu=2401,Au=2402,jp=3200,xo=0,Qp=1,Si="",Xt="srgb",gi="srgb-linear",Xa="linear",ut="srgb",Il=7680,em=519,tm=512,nm=513,im=514,ed=515,sm=516,rm=517,td=518,nd=519,am=35044,id="300 es",ti=2e3,Br=2001;Z0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Z0.Float16Array=Float16Array);Qf={},zr=null;hm={[Ll]:Ll,[Dl]:Or,[Ul]:Ul,[Rs]:Fl,[Nl]:Nl,[Or]:Dl,[Ol]:Ol,[Fl]:Rs},ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ep=1234567,Ha=Math.PI/180,Vr=180/Math.PI;od={DEG2RAD:Ha,RAD2DEG:Vr,generateUUID:ea,clamp:et,euclideanModulo:rd,mapLinear:K0,inverseLerp:j0,lerp:Ga,damp:Q0,pingpong:ex,smoothstep:tx,smootherstep:nx,randInt:ix,randFloat:sx,randFloatSpread:rx,seededRandom:ax,degToRad:ox,radToDeg:lx,isPowerOfTwo:cx,ceilPowerOfTwo:hx,floorPowerOfTwo:_o,setQuaternionFromProperEuler:ux,normalize:dm,denormalize:um},Xe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Rn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],g=r[a+1],p=r[a+2],v=r[a+3];if(d!==v||l!==u||c!==g||h!==p){let f=l*u+c*g+h*p+d*v;f<0&&(u=-u,g=-g,p=-p,v=-v,f=-f);let m=1-o;if(f<.9995){let y=Math.acos(f),C=Math.sin(y);m=Math.sin(m*y)/C,o=Math.sin(o*y)/C,l=l*m+u*o,c=c*m+g*o,h=h*m+p*o,d=d*m+v*o}else{l=l*m+u*o,c=c*m+g*o,h=h*m+p*o,d=d*m+v*o;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],g=r[a+2],p=r[a+3];return e[t]=o*p+h*d+l*g-c*u,e[t+1]=l*p+h*u+c*d-o*g,e[t+2]=c*p+h*g+o*u-l*d,e[t+3]=h*p-o*d-l*u-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),g=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*g*p,this._y=c*g*d-u*h*p,this._z=c*h*p+u*g*d,this._w=c*h*d-u*g*p;break;case"YXZ":this._x=u*h*d+c*g*p,this._y=c*g*d-u*h*p,this._z=c*h*p-u*g*d,this._w=c*h*d+u*g*p;break;case"ZXY":this._x=u*h*d-c*g*p,this._y=c*g*d+u*h*p,this._z=c*h*p+u*g*d,this._w=c*h*d-u*g*p;break;case"ZYX":this._x=u*h*d-c*g*p,this._y=c*g*d+u*h*p,this._z=c*h*p-u*g*d,this._w=c*h*d+u*g*p;break;case"YZX":this._x=u*h*d+c*g*p,this._y=c*g*d+u*h*p,this._z=c*h*p-u*g*d,this._w=c*h*d-u*g*p;break;case"XZY":this._x=u*h*d-c*g*p,this._y=c*g*d-u*h*p,this._z=c*h*p+u*g*d,this._w=c*h*d+u*g*p;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){let g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(i>o&&i>d){let g=2*Math.sqrt(1+i-o-d);this._w=(h-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>d){let g=2*Math.sqrt(1+o-i-d);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+d-i-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(tp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(tp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return nu.copy(this).projectOnVector(e),this.sub(nu)}reflect(e){return this.sub(nu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nu=new N,tp=new Rn,Ge=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],g=i[5],p=i[8],v=s[0],f=s[3],m=s[6],y=s[1],C=s[4],w=s[7],R=s[2],E=s[5],_=s[8];return r[0]=a*v+o*y+l*R,r[3]=a*f+o*C+l*E,r[6]=a*m+o*w+l*_,r[1]=c*v+h*y+d*R,r[4]=c*f+h*C+d*E,r[7]=c*m+h*w+d*_,r[2]=u*v+g*y+p*R,r[5]=u*f+g*C+p*E,r[8]=u*m+g*w+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,g=c*r-a*l,p=t*d+i*u+s*g;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=d*v,e[1]=(s*c-h*i)*v,e[2]=(o*i-s*a)*v,e[3]=u*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=g*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Fi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(iu.makeScale(e,t)),this}rotate(e){return Fi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(iu.makeRotation(-e)),this}translate(e,t){return Fi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(iu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},iu=new Ge,np=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ip=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);st=dx();zl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{br===void 0&&(br=$a("canvas")),br.width=e.width,br.height=e.height;let s=br.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=br}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=$a("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=rs(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(rs(t[i]/255)*255):t[i]=rs(t[i]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},fx=0,Hr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:fx++}),this.uuid=ea(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(su(s[a].image)):r.push(su(s[a]))}else r=su(s);i.url=r}return t||(e.images[this.uuid]=i),i}};px=0,ru=new N,Cn=class n extends ki{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ui,s=Ui,r=tn,a=hs,o=Mi,l=Ln,c=n.DEFAULT_ANISOTROPY,h=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:px++}),this.uuid=ea(),this.name="",this.source=new Hr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ru).x}get height(){return this.source.getSize(ru).y}get depth(){return this.source.getSize(ru).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case kr:e.x=e.x-Math.floor(e.x);break;case Ui:e.x=e.x<0?0:1;break;case kl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case kr:e.y=e.y-Math.floor(e.y);break;case Ui:e.y=e.y<0?0:1;break;case kl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=Xu;Cn.DEFAULT_ANISOTROPY=1;mt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=et(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],g=l[5],p=l[9],v=l[2],f=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(p-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(p+f)<.1&&Math.abs(c+g+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(c+1)/2,w=(g+1)/2,R=(m+1)/2,E=(h+u)/4,_=(d+v)/4,T=(p+f)/4;return C>w&&C>R?C<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(C),s=E/i,r=_/i):w>R?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=E/s,r=T/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=_/r,s=T/r),this.set(i,s,r,t),this}let y=Math.sqrt((f-p)*(f-p)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(f-p)/y,this.y=(d-v)/y,this.z=(u-h)/y,this.w=Math.acos((c+g+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vl=class extends ki{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Cn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Hr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Vl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},qa=class extends Cn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Hl=class extends Cn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ft=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,h,d,u,g,p,v,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,d,u,g,p,v,f)}set(e,t,i,s,r,a,o,l,c,h,d,u,g,p,v,f){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=g,m[7]=p,m[11]=v,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/wr.setFromMatrixColumn(e,0).length(),r=1/wr.setFromMatrixColumn(e,1).length(),a=1/wr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,g=a*d,p=o*h,v=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=g+p*c,t[5]=u-v*c,t[9]=-o*l,t[2]=v-u*c,t[6]=p+g*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,g=l*d,p=c*h,v=c*d;t[0]=u+v*o,t[4]=p*o-g,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=g*o-p,t[6]=v+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,g=l*d,p=c*h,v=c*d;t[0]=u-v*o,t[4]=-a*d,t[8]=p+g*o,t[1]=g+p*o,t[5]=a*h,t[9]=v-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,g=a*d,p=o*h,v=o*d;t[0]=l*h,t[4]=p*c-g,t[8]=u*c+v,t[1]=l*d,t[5]=v*c+u,t[9]=g*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,g=a*c,p=o*l,v=o*c;t[0]=l*h,t[4]=v-u*d,t[8]=p*d+g,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=g*d+p,t[10]=u-v*d}else if(e.order==="XZY"){let u=a*l,g=a*c,p=o*l,v=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+v,t[5]=a*h,t[9]=g*d-p,t[2]=p*d-g,t[6]=o*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mx,e,gx)}lookAt(e,t,i){let s=this.elements;return Vn.subVectors(e,t),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),ws.crossVectors(i,Vn),ws.lengthSq()===0&&(Math.abs(i.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),ws.crossVectors(i,Vn)),ws.normalize(),rl.crossVectors(Vn,ws),s[0]=ws.x,s[4]=rl.x,s[8]=Vn.x,s[1]=ws.y,s[5]=rl.y,s[9]=Vn.y,s[2]=ws.z,s[6]=rl.z,s[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],g=i[13],p=i[2],v=i[6],f=i[10],m=i[14],y=i[3],C=i[7],w=i[11],R=i[15],E=s[0],_=s[4],T=s[8],D=s[12],P=s[1],O=s[5],k=s[9],U=s[13],V=s[2],X=s[6],j=s[10],$=s[14],ne=s[3],q=s[7],ie=s[11],we=s[15];return r[0]=a*E+o*P+l*V+c*ne,r[4]=a*_+o*O+l*X+c*q,r[8]=a*T+o*k+l*j+c*ie,r[12]=a*D+o*U+l*$+c*we,r[1]=h*E+d*P+u*V+g*ne,r[5]=h*_+d*O+u*X+g*q,r[9]=h*T+d*k+u*j+g*ie,r[13]=h*D+d*U+u*$+g*we,r[2]=p*E+v*P+f*V+m*ne,r[6]=p*_+v*O+f*X+m*q,r[10]=p*T+v*k+f*j+m*ie,r[14]=p*D+v*U+f*$+m*we,r[3]=y*E+C*P+w*V+R*ne,r[7]=y*_+C*O+w*X+R*q,r[11]=y*T+C*k+w*j+R*ie,r[15]=y*D+C*U+w*$+R*we,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],g=e[14],p=e[3],v=e[7],f=e[11],m=e[15],y=l*g-c*u,C=o*g-c*d,w=o*u-l*d,R=a*g-c*h,E=a*u-l*h,_=a*d-o*h;return t*(v*y-f*C+m*w)-i*(p*y-f*R+m*E)+s*(p*C-v*R+m*_)-r*(p*w-v*E+f*_)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],g=e[11],p=e[12],v=e[13],f=e[14],m=e[15],y=t*o-i*a,C=t*l-s*a,w=t*c-r*a,R=i*l-s*o,E=i*c-r*o,_=s*c-r*l,T=h*v-d*p,D=h*f-u*p,P=h*m-g*p,O=d*f-u*v,k=d*m-g*v,U=u*m-g*f,V=y*U-C*k+w*O+R*P-E*D+_*T;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/V;return e[0]=(o*U-l*k+c*O)*X,e[1]=(s*k-i*U-r*O)*X,e[2]=(v*_-f*E+m*R)*X,e[3]=(u*E-d*_-g*R)*X,e[4]=(l*P-a*U-c*D)*X,e[5]=(t*U-s*P+r*D)*X,e[6]=(f*w-p*_-m*C)*X,e[7]=(h*_-u*w+g*C)*X,e[8]=(a*k-o*P+c*T)*X,e[9]=(i*P-t*k-r*T)*X,e[10]=(p*E-v*w+m*y)*X,e[11]=(d*w-h*E-g*y)*X,e[12]=(o*D-a*O-l*T)*X,e[13]=(t*O-i*D+s*T)*X,e[14]=(v*C-p*R-f*y)*X,e[15]=(h*R-d*C+u*y)*X,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,g=r*h,p=r*d,v=a*h,f=a*d,m=o*d,y=l*c,C=l*h,w=l*d,R=i.x,E=i.y,_=i.z;return s[0]=(1-(v+m))*R,s[1]=(g+w)*R,s[2]=(p-C)*R,s[3]=0,s[4]=(g-w)*E,s[5]=(1-(u+m))*E,s[6]=(f+y)*E,s[7]=0,s[8]=(p+C)*_,s[9]=(f-y)*_,s[10]=(1-(u+v))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=wr.set(s[0],s[1],s[2]).length(),o=wr.set(s[4],s[5],s[6]).length(),l=wr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),di.copy(this);let c=1/a,h=1/o,d=1/l;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=d,di.elements[9]*=d,di.elements[10]*=d,t.setFromRotationMatrix(di),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=ti,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(i-s),u=(t+e)/(t-e),g=(i+s)/(i-s),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===ti)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Br)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=ti,l=!1){let c=this.elements,h=2/(t-e),d=2/(i-s),u=-(t+e)/(t-e),g=-(i+s)/(i-s),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===ti)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===Br)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},wr=new N,di=new ft,mx=new N(0,0,0),gx=new N(1,1,1),ws=new N,rl=new N,Vn=new N,sp=new ft,rp=new Rn,as=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-et(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return sp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rp.setFromEuler(this),this.setFromQuaternion(rp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};as.DEFAULT_ORDER="XYZ";Gr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},xx=0,ap=new N,Er=new Rn,es=new ft,al=new N,ka=new N,_x=new N,vx=new Rn,op=new N(1,0,0),lp=new N(0,1,0),cp=new N(0,0,1),hp={type:"added"},yx={type:"removed"},Tr={type:"childadded",child:null},au={type:"childremoved",child:null},ou=!0,lu=!0,Wn=class n extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xx++}),this.uuid=ea(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new N,t=new as,i=new Rn,s=new N(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new Ge}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=ou,this.matrixWorldAutoUpdate=lu,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.multiply(Er),this}rotateOnWorldAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.premultiply(Er),this}rotateX(e){return this.rotateOnAxis(op,e)}rotateY(e){return this.rotateOnAxis(lp,e)}rotateZ(e){return this.rotateOnAxis(cp,e)}translateOnAxis(e,t){return ap.copy(e).applyQuaternion(this.quaternion),this.position.add(ap.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(op,e)}translateY(e){return this.translateOnAxis(lp,e)}translateZ(e){return this.translateOnAxis(cp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(es.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?al.copy(e):al.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ka.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?es.lookAt(ka,al,this.up):es.lookAt(al,ka,this.up),this.quaternion.setFromRotationMatrix(es),s&&(es.extractRotation(s.matrixWorld),Er.setFromRotationMatrix(es),this.quaternion.premultiply(Er.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Oe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hp),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null):Oe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(yx),au.child=e,this.dispatchEvent(au),au.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),es.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),es.multiply(e.parent.matrixWorld)),e.applyMatrix4(es),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hp),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,e,_x),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,vx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),g=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),g.length>0&&(i.animations=g),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ou}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ou=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lu=e}};Wn.DEFAULT_UP=new N(0,1,0);$t=class extends Wn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Mx={type:"move"},Wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let f=t.getJointPose(v,i),m=this._getHandJoint(c,v);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),g=.02,p=.005;c.inputState.pinching&&u>g+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=g-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Mx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new $t;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},fm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},Qs={h:0,s:0,l:0};qe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=st.workingColorSpace){if(e=rd(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=cu(a,r,e+1/3),this.g=cu(a,r,e),this.b=cu(a,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=Xt){function i(r){r!==void 0&&parseFloat(r)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){let i=fm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rs(e.r),this.g=rs(e.g),this.b=rs(e.b),this}copyLinearToSRGB(e){return this.r=Fr(e.r),this.g=Fr(e.g),this.b=Fr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return st.workingToColorSpace(ln.copy(this),e),Math.round(et(ln.r*255,0,255))*65536+Math.round(et(ln.g*255,0,255))*256+Math.round(et(ln.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(ln.copy(this),t);let i=ln.r,s=ln.g,r=ln.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=Xt){st.workingToColorSpace(ln.copy(this),e);let t=ln.r,i=ln.g,s=ln.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(fi),this.setHSL(fi.h+e,fi.s+t,fi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(fi),e.getHSL(Qs),fi.s===0&&(fi.h=Qs.h),Qs.s===0&&(Qs.h=fi.h);let i=Ga(fi.h,Qs.h,t),s=Ga(fi.s,Qs.s,t),r=Ga(fi.l,Qs.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new qe;qe.NAMES=fm;Xr=class extends Wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new as,this.environmentIntensity=1,this.environmentRotation=new as,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},pi=new N,ts=new N,hu=new N,ns=new N,Ar=new N,Rr=new N,up=new N,uu=new N,du=new N,fu=new N,pu=new mt,mu=new mt,gu=new mt,Ya=class n{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),pi.subVectors(e,t),s.cross(pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){pi.subVectors(s,t),ts.subVectors(i,t),hu.subVectors(e,t);let a=pi.dot(pi),o=pi.dot(ts),l=pi.dot(hu),c=ts.dot(ts),h=ts.dot(hu),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,g=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-g-p,p,g)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ns)===null?!1:ns.x>=0&&ns.y>=0&&ns.x+ns.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,ns)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ns.x),l.addScaledVector(a,ns.y),l.addScaledVector(o,ns.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return pu.setScalar(0),mu.setScalar(0),gu.setScalar(0),pu.fromBufferAttribute(e,t),mu.fromBufferAttribute(e,i),gu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(pu,r.x),a.addScaledVector(mu,r.y),a.addScaledVector(gu,r.z),a}static isFrontFacing(e,t,i,s){return pi.subVectors(i,t),ts.subVectors(e,t),pi.cross(ts).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pi.subVectors(this.c,this.b),ts.subVectors(this.a,this.b),pi.cross(ts).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Ar.subVectors(s,i),Rr.subVectors(r,i),uu.subVectors(e,i);let l=Ar.dot(uu),c=Rr.dot(uu);if(l<=0&&c<=0)return t.copy(i);du.subVectors(e,s);let h=Ar.dot(du),d=Rr.dot(du);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(Ar,a);fu.subVectors(e,r);let g=Ar.dot(fu),p=Rr.dot(fu);if(p>=0&&g<=p)return t.copy(r);let v=g*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(Rr,o);let f=h*p-g*d;if(f<=0&&d-h>=0&&g-p>=0)return up.subVectors(r,s),o=(d-h)/(d-h+(g-p)),t.copy(s).addScaledVector(up,o);let m=1/(f+v+u);return a=v*m,o=u*m,t.copy(i).addScaledVector(Ar,a).addScaledVector(Rr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,mi):mi.fromBufferAttribute(r,a),mi.applyMatrix4(e.matrixWorld),this.expandByPoint(mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ol.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ol.copy(i.boundingBox)),ol.applyMatrix4(e.matrixWorld),this.union(ol)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,mi),mi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ba),ll.subVectors(this.max,Ba),Cr.subVectors(e.a,Ba),Pr.subVectors(e.b,Ba),Ir.subVectors(e.c,Ba),!xu(Sx,Cr,Pr,Ir,ll)))return!1;Es.subVectors(Pr,Cr),Ts.subVectors(Ir,Pr),er.subVectors(Cr,Ir);let t=[0,-Es.z,Es.y,0,-Ts.z,Ts.y,0,-er.z,er.y,Es.z,0,-Es.x,Ts.z,0,-Ts.x,er.z,0,-er.x,-Es.y,Es.x,0,-Ts.y,Ts.x,0,-er.y,er.x,0];return xu(t,Cr,Pr,Ir,ll)?(cl.crossVectors(Es,Ts),t=[cl.x,cl.y,cl.z],xu(t,Cr,Pr,Ir,ll)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(is),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},is=[new N,new N,new N,new N,new N,new N,new N,new N],mi=new N,ol=new xn,Cr=new N,Pr=new N,Ir=new N,Es=new N,Ts=new N,er=new N,Ba=new N,ll=new N,cl=new N,tr=new N,Sx=[1,0,0,0,1,0,0,0,1];Vt=new N,hl=new Xe,bx=0,mn=class extends ki{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=am,this.updateRanges=[],this.gpuType=Nn,this.version=0,this._normalizationScale=e!==void 0?ad(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)hl.fromBufferAttribute(this,t),hl.applyMatrix3(e),this.setXY(t,hl.x,hl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):um(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):dm(e,this.array)}},Za=class extends mn{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Ja=class extends mn{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Ht=class extends mn{constructor(e,t,i){super(new Float32Array(e),t,i)}},wx=new xn,za=new N,_u=new N,$r=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):wx.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;za.subVectors(e,this.center);let t=za.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(za,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_u.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(za.copy(e.center).add(_u)),this.expandByPoint(za.copy(e.center).sub(_u))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ex=0,ei=new ft,vu=new Wn,Lr=new N,Hn=new xn,Va=new xn,Ni=new N,ul=new N,dl=new N,Pn=class n extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ex++}),this.uuid=ea(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Y0(e)?Ja:Za)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ge().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,t,i){return ei.makeTranslation(e,t,i),this.applyMatrix4(ei),this}scale(e,t,i){return ei.makeScale(e,t,i),this.applyMatrix4(ei),this}lookAt(e){return vu.lookAt(e),vu.updateMatrix(),this.applyMatrix4(vu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lr).negate(),this.translate(Lr.x,Lr.y,Lr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ht(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(ul.addVectors(this.boundingBox.min,Hn.min),dl.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(ul),this.boundingBox.expandByPoint(dl)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $r);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let i=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Va.setFromBufferAttribute(o),this.morphTargetsRelative?(ul.addVectors(Hn.min,Va.min),dl.addVectors(Hn.max,Va.max),Hn.expandByPoint(ul),Hn.expandByPoint(dl)):(Hn.expandByPoint(Va.min),Hn.expandByPoint(Va.max))}Hn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Ni.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ni));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ni.fromBufferAttribute(o,c),l&&(Lr.fromBufferAttribute(e,c),Ni.add(Lr)),s=Math.max(s,i.distanceToSquared(Ni))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new mn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new N,l[D]=new N;let h=new N,d=new N,u=new N,g=new Xe,p=new Xe,v=new Xe,f=new N,m=new N;function y(D,P,O){c[D]=c[P]=c[O]=1,h.fromBufferAttribute(i,D),d.fromBufferAttribute(i,P),u.fromBufferAttribute(i,O),g.fromBufferAttribute(r,D),p.fromBufferAttribute(r,P),v.fromBufferAttribute(r,O),d.sub(h),u.sub(h),p.sub(g),v.sub(g);let k=1/(p.x*v.y-v.x*p.y);isFinite(k)&&(f.copy(d).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(k),m.copy(u).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(k),o[D].add(f),o[P].add(f),o[O].add(f),l[D].add(m),l[P].add(m),l[O].add(m))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let D=0,P=C.length;D<P;++D){let O=C[D],k=O.start,U=O.count;for(let V=k,X=Math.min(e.count,k+U);V<X;V+=3)y(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let w=new N,R=new N,E=new N,_=new N;function T(D){E.fromBufferAttribute(s,D),_.copy(E);let P=o[D];w.copy(P),w.sub(E.multiplyScalar(E.dot(P))).normalize(),w.lengthSq()===0&&(Math.abs(_.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(_,w).normalize()),R.crossVectors(_,P);let k=R.dot(l[D])<0?-1:1;a.setXYZW(D,w.x,w.y,w.z,k)}for(let D=0,P=i.count;D<P;++D)c[D]&&T(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new mn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,g=i.count;u<g;u++)i.setXYZ(u,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,d=new N;if(e)for(let u=0,g=e.count;u<g;u+=3){let p=e.getX(u+0),v=e.getX(u+1),f=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,f),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,f),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let u=0,g=t.count;u<g;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ni.fromBufferAttribute(e,t),Ni.normalize(),e.setXYZ(t,Ni.x,Ni.y,Ni.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),g=0,p=0;for(let v=0,f=l.length;v<f;v++){o.isInterleavedBufferAttribute?g=l[v]*o.data.stride+o.offset:g=l[v]*h;for(let m=0;m<h;m++)u[p++]=c[g++]}return new mn(u,h,d)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],g=e(u,i);l.push(g)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let g=c[d];h.push(g.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,g=d.length;u<g;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},yu=new N,Tx=new N,Ax=new Ge,Gn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=yu.subVectors(i,t).cross(Tx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(yu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Ax.getNormalMatrix(e),s=this.coplanarPoint(yu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Rx=0,Bi=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rx++}),this.uuid=ea(),this.name="",this.type="Material",this.blending=jr,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fu,this.blendDst=Ou,this.blendEquation=or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=em,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Il,this.stencilZFail=Il,this.stencilZPass=Il,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Gn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Xe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ss=new N,Mu=new N,fl=new N,pl=new N,Ka=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ss)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ss.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ss.copy(this.origin).addScaledVector(this.direction,t),ss.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Mu.copy(e).add(t).multiplyScalar(.5),fl.copy(t).sub(e).normalize(),pl.copy(this.origin).sub(Mu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(fl),o=pl.dot(this.direction),l=-pl.dot(fl),c=pl.lengthSq(),h=Math.abs(1-a*a),d,u,g,p;if(h>0)if(d=a*l-o,u=a*o-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let v=1/h;d*=v,u*=v,g=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),g=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),g=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),g=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),g=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),g=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),g=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Mu).addScaledVector(fl,u),g}intersectSphere(e,t){if(e.radius<0)return null;ss.subVectors(e.center,this.origin);let i=ss.dot(this.direction),s=ss.dot(ss)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ss)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,g=e.z-a.z,p=t.x-a.x,v=t.y-a.y,f=t.z-a.z,m=i.x-a.x,y=i.y-a.y,C=i.z-a.z,w=Math.abs(l),R=Math.abs(c),E=Math.abs(h),_,T,D,P,O,k,U,V,X,j,$,ne;if(w>=R&&w>=E?(D=l,k=d,X=p,ne=m,l>=0?(_=c,T=h,P=u,O=g,U=v,V=f,j=y,$=C):(_=h,T=c,P=g,O=u,U=f,V=v,j=C,$=y)):R>=E?(D=c,k=u,X=v,ne=y,c>=0?(_=h,T=l,P=g,O=d,U=f,V=p,j=C,$=m):(_=l,T=h,P=d,O=g,U=p,V=f,j=m,$=C)):(D=h,k=g,X=f,ne=C,h>=0?(_=l,T=c,P=d,O=u,U=p,V=v,j=m,$=y):(_=c,T=l,P=u,O=d,U=v,V=p,j=y,$=m)),D===0)return null;let q=_/D,ie=T/D,we=1/D,Ae=P-q*k,Qe=O-ie*k,Q=U-q*X,Me=V-ie*X,Ce=j-q*ne,Ue=$-ie*ne,Se=Ce*Me-Ue*Q,$e=Ae*Ue-Qe*Ce,Bt=Q*Qe-Me*Ae;if(s){if(Se<0||$e<0||Bt<0)return null}else if((Se<0||$e<0||Bt<0)&&(Se>0||$e>0||Bt>0))return null;let ke=Se+$e+Bt;if(ke===0)return null;let dt=we*(Se*k+$e*X+Bt*ne);return(ke>0?dt<0:dt>0)?null:this.at(dt/ke,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gl=class extends Bi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new as,this.combine=ku,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},dp=new ft,nr=new Ka,ml=new $r,fp=new N,gl=new N,xl=new N,_l=new N,pp=new N,mp=new N,gp=new N,vl=new Xe,yl=new Xe,Ml=new Xe,Su=new mt,Sl=new mt,xp=new N,bl=new N,Ft=class extends Wn{constructor(e=new Pn,t=new Gl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Sl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Su.fromBufferAttribute(a[c],t),o?Sl.addScaledVector(Su,d):Sl.addScaledVector(Su.sub(i),d))}i.add(Sl)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ml.copy(i.boundingSphere),ml.applyMatrix4(r),nr.copy(e.ray).recast(e.near),!(ml.containsPoint(nr.origin)===!1&&(nr.intersectSphere(ml,fp)===null||nr.origin.distanceToSquared(fp)>(e.far-e.near)**2))&&(dp.copy(r).invert(),nr.copy(e.ray).applyMatrix4(dp),!(i.boundingBox!==null&&nr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,nr)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let f=u[p],m=a[f.materialIndex],y=Math.max(f.start,g.start),C=Math.min(o.count,Math.min(f.start+f.count,g.start+g.count));for(let w=y,R=C;w<R;w+=3){let E=o.getX(w),_=o.getX(w+1),T=o.getX(w+2);s=wl(this,m,e,i,c,h,d,E,_,T),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let p=Math.max(0,g.start),v=Math.min(o.count,g.start+g.count);for(let f=p,m=v;f<m;f+=3){let y=o.getX(f),C=o.getX(f+1),w=o.getX(f+2);s=wl(this,a,e,i,c,h,d,y,C,w),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let f=u[p],m=a[f.materialIndex],y=Math.max(f.start,g.start),C=Math.min(l.count,Math.min(f.start+f.count,g.start+g.count));for(let w=y,R=C;w<R;w+=3){let E=w,_=w+1,T=w+2;s=wl(this,m,e,i,c,h,d,E,_,T),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let p=Math.max(0,g.start),v=Math.min(l.count,g.start+g.count);for(let f=p,m=v;f<m;f+=3){let y=f,C=f+1,w=f+2;s=wl(this,a,e,i,c,h,d,y,C,w),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};qr=class extends Cn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Pt,h=Pt,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ir=new $r,Px=new Xe(.5,.5),El=new N,Cs=class{constructor(e=new Gn,t=new Gn,i=new Gn,s=new Gn,r=new Gn,a=new Gn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ti,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],g=r[7],p=r[8],v=r[9],f=r[10],m=r[11],y=r[12],C=r[13],w=r[14],R=r[15];if(s[0].setComponents(c-a,g-h,m-p,R-y).normalize(),s[1].setComponents(c+a,g+h,m+p,R+y).normalize(),s[2].setComponents(c+o,g+d,m+v,R+C).normalize(),s[3].setComponents(c-o,g-d,m-v,R-C).normalize(),i)s[4].setComponents(l,u,f,w).normalize(),s[5].setComponents(c-l,g-u,m-f,R-w).normalize();else if(s[4].setComponents(c-l,g-u,m-f,R-w).normalize(),t===ti)s[5].setComponents(c+l,g+u,m+f,R+w).normalize();else if(t===Br)s[5].setComponents(l,u,f,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ir.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ir.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(e){ir.center.set(0,0,0);let t=Px.distanceTo(e.center);return ir.radius=.7071067811865476+t,ir.applyMatrix4(e.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(El.x=s.normal.x>0?e.max.x:e.min.x,El.y=s.normal.y>0?e.max.y:e.min.y,El.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(El)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_p=new ft,Wl=class n{constructor(){this.coordinateSystem=ti,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];_p.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Cs),i[s].setFromProjectionMatrix(_p,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Cs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}},ja=class extends Cn{constructor(e=[],t=cs,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xi=class extends Cn{constructor(e,t,i=vi,s,r,a,o=Pt,l=Pt,c,h=Oi,d=1){if(h!==Oi&&h!==Vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Hr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Qa=class extends xi{constructor(e,t=vi,i=cs,s,r,a=Pt,o=Pt,l,c=Oi){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},eo=class extends Cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Yr=class n extends Pn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,g=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,s,a,2),p("x","z","y",1,-1,e,i,-t,s,a,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(d,2));function p(v,f,m,y,C,w,R,E,_,T,D){let P=w/_,O=R/T,k=w/2,U=R/2,V=E/2,X=_+1,j=T+1,$=0,ne=0,q=new N;for(let ie=0;ie<j;ie++){let we=ie*O-U;for(let Ae=0;Ae<X;Ae++){let Qe=Ae*P-k;q[v]=Qe*y,q[f]=we*C,q[m]=V,c.push(q.x,q.y,q.z),q[v]=0,q[f]=0,q[m]=E>0?1:-1,h.push(q.x,q.y,q.z),d.push(Ae/_),d.push(1-ie/T),$+=1}}for(let ie=0;ie<T;ie++)for(let we=0;we<_;we++){let Ae=u+we+X*ie,Qe=u+we+X*(ie+1),Q=u+(we+1)+X*(ie+1),Me=u+(we+1)+X*ie;l.push(Ae,Qe,Me),l.push(Qe,Q,Me),ne+=6}o.addGroup(g,ne,D),g+=ne,u+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},to=class n extends Pn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],g=[],p=0,v=[],f=i/2,m=0;y(),a===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(h),this.setAttribute("position",new Ht(d,3)),this.setAttribute("normal",new Ht(u,3)),this.setAttribute("uv",new Ht(g,2));function y(){let w=new N,R=new N,E=0,_=(t-e)/i;for(let T=0;T<=r;T++){let D=[],P=T/r,O=P*(t-e)+e;for(let k=0;k<=s;k++){let U=k/s,V=U*l+o,X=Math.sin(V),j=Math.cos(V);R.x=O*X,R.y=-P*i+f,R.z=O*j,d.push(R.x,R.y,R.z),w.set(X,_,j).normalize(),u.push(w.x,w.y,w.z),g.push(U,1-P),D.push(p++)}v.push(D)}for(let T=0;T<s;T++)for(let D=0;D<r;D++){let P=v[D][T],O=v[D+1][T],k=v[D+1][T+1],U=v[D][T+1];(e>0||D!==0)&&(h.push(P,O,U),E+=3),(t>0||D!==r-1)&&(h.push(O,k,U),E+=3)}c.addGroup(m,E,0),m+=E}function C(w){let R=p,E=new Xe,_=new N,T=0,D=w===!0?e:t,P=w===!0?1:-1;for(let k=1;k<=s;k++)d.push(0,f*P,0),u.push(0,P,0),g.push(.5,.5),p++;let O=p;for(let k=0;k<=s;k++){let V=k/s*l+o,X=Math.cos(V),j=Math.sin(V);_.x=D*j,_.y=f*P,_.z=D*X,d.push(_.x,_.y,_.z),u.push(0,P,0),E.x=X*.5+.5,E.y=j*.5*P+.5,g.push(E.x,E.y),p++}for(let k=0;k<s;k++){let U=R+k,V=O+k;w===!0?h.push(V,V+1,U):h.push(V+1,V,U),T+=3}c.addGroup(m,T,w===!0?1:2),m+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},os=class n extends Pn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,g=[],p=[],v=[],f=[];for(let m=0;m<h;m++){let y=m*u-a;for(let C=0;C<c;C++){let w=C*d-r;p.push(w,-y,0),v.push(0,0,1),f.push(C/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let C=y+c*m,w=y+c*(m+1),R=y+1+c*(m+1),E=y+1+c*m;g.push(C,w,E),g.push(w,R,E)}this.setIndex(g),this.setAttribute("position",new Ht(p,3)),this.setAttribute("normal",new Ht(v,3)),this.setAttribute("uv",new Ht(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},no=class extends Bi{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new qe(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};Wc={clone:cr,merge:hn},Lx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cn=class extends Bi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lx,this.fragmentShader=Nx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cr(e.uniforms),this.uniformsGroups=Ix(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new qe().setHex(s.value);break;case"v2":this.uniforms[i].value=new Xe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new N().fromArray(s.value);break;case"v4":this.uniforms[i].value=new mt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ge().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ft().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Xl=class extends cn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Zr=class extends Bi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xo,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new as,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},io=class extends Bi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xo,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},$l=class extends Bi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ql=class extends Bi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Ps=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Yl=class extends Ps{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Eu,endingEnd:Eu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Tu:r=e,o=2*t-i;break;case Au:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Tu:a=e,l=2*i-t;break;case Au:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,g=this._weightNext,p=(i-t)/(s-t),v=p*p,f=v*p,m=-u*f+2*u*v-u*p,y=(1+u)*f+(-1.5-2*u)*v+(-.5+u)*p+1,C=(-1-g)*f+(1.5+g)*v+.5*p,w=g*f-g*v;for(let R=0;R!==o;++R)r[R]=m*a[h+R]+y*a[c+R]+C*a[l+R]+w*a[d+R];return r}},Zl=class extends Ps{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Jl=class extends Ps{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Kl=class extends Ps{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(i-t)/(s-t),v=1-p;for(let f=0;f!==o;++f)r[f]=a[c+f]*v+a[l+f]*p;return r}let u=o*2,g=e-1;for(let p=0;p!==o;++p){let v=a[c+p],f=a[l+p],m=g*u+p*2,y=d[m],C=d[m+1],w=e*u+p*2,R=h[w],E=h[w+1],_=Ux(i,t,y,R,s);r[p]=pm(_,v,C,E,f)}return r}};Xn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Nr(t,this.TimeBufferType),this.values=Nr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Nr(e.times,Array),values:Nr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Tl(e.settings)&&(i.settings={inTangents:Nr(e.settings.inTangents,Array),outTangents:Nr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Kl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Wa:t=this.InterpolantFactoryMethodDiscrete;break;case Bl:t=this.InterpolantFactoryMethodLinear;break;case Pl:t=this.InterpolantFactoryMethodSmooth;break;case wu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ve("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wa;case this.InterpolantFactoryMethodLinear:return Bl;case this.InterpolantFactoryMethodSmooth:return Pl;case this.InterpolantFactoryMethodBezier:return wu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Tl(this.settings)&&(yp(this.settings.inTangents,e),yp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Tl(this.settings)&&(Mp(this.settings.inTangents,e),Mp(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Oe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Oe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Oe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Oe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&J0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Oe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Pl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*i,u=d-i,g=d+i;for(let p=0;p!==i;++p){let v=t[d+p];if(v!==t[u+p]||v!==t[g+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,u=a*i;for(let g=0;g!==i;++g)t[u+g]=t[d+g]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Tl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Xn.prototype.ValueTypeName="";Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=Bl;Is=class extends Xn{constructor(e,t,i){super(e,t,i)}};Is.prototype.ValueTypeName="bool";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=Wa;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;jl=class extends Xn{constructor(e,t,i,s){super(e,t,i,s)}};jl.prototype.ValueTypeName="color";Ql=class extends Xn{constructor(e,t,i,s){super(e,t,i,s)}};Ql.prototype.ValueTypeName="number";ec=class extends Ps{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Rn.slerpFlat(r,0,a,c-o,a,c,l);return r}},so=class extends Xn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new ec(this.times,this.values,this.getValueSize(),e)}};so.prototype.ValueTypeName="quaternion";so.prototype.InterpolantFactoryMethodSmooth=void 0;Ls=class extends Xn{constructor(e,t,i){super(e,t,i)}};Ls.prototype.ValueTypeName="string";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=Wa;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;tc=class extends Xn{constructor(e,t,i,s){super(e,t,i,s)}};tc.prototype.ValueTypeName="vector";nc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let g=c[d],p=c[d+1];if(g.global&&(g.lastIndex=0),g.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mm=new nc,ic=class{constructor(e){this.manager=e!==void 0?e:mm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ic.DEFAULT_MATERIAL_NAME="__DEFAULT";sc=class extends Wn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},bu=new ft,Sp=new N,bp=new N,rc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xe(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cs,this._frameExtents=new Xe(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Sp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sp),bp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){bu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(bu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Br||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(bu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Al=new N,Rl=new Rn,Di=new N,ro=class extends Wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Al,Rl,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Al,Rl,Di.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Al,Rl,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Al,Rl,Di.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},As=new N,wp=new Xe,Ep=new Xe,pn=class extends ro{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Vr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ha*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vr*2*Math.atan(Math.tan(Ha*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){As.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(As.x,As.y).multiplyScalar(-e/As.z),As.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(As.x,As.y).multiplyScalar(-e/As.z)}getViewSize(e,t){return this.getViewBounds(e,wp,Ep),t.subVectors(Ep,wp)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ha*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ls=class extends ro{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ru=class extends rc{constructor(){super(new ls(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sr=class extends sc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wn.DEFAULT_UP),this.updateMatrix(),this.target=new Wn,this.shadow=new Ru}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Dr=-90,Ur=1,Jr=class extends Wn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(Dr,Ur,e,t);s.layers=this.layers,this.add(s);let r=new pn(Dr,Ur,e,t);r.layers=this.layers,this.add(r);let a=new pn(Dr,Ur,e,t);a.layers=this.layers,this.add(a);let o=new pn(Dr,Ur,e,t);o.layers=this.layers,this.add(o);let l=new pn(Dr,Ur,e,t);l.layers=this.layers,this.add(l);let c=new pn(Dr,Ur,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Br)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,g),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},ac=class extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},cd="\\[\\]\\.:\\/",Fx=new RegExp("["+cd+"]","g"),hd="[^"+cd+"]",Ox="[^"+cd.replace("\\.","")+"]",kx=/((?:WC+[\/:])*)/.source.replace("WC",hd),Bx=/(WCOD+)?/.source.replace("WCOD",Ox),zx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hd),Vx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hd),Hx=new RegExp("^"+kx+Bx+zx+Vx+"$"),Gx=["material","materials","bones","map"],Cl=["__proto__","constructor","prototype"],Cu=class{constructor(e,t,i){let s=i||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},wt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Fx,"")}static parseTrackName(e){let t=Hx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Gx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(Cl.includes(i)||Cl.includes(t.objectIndex)||Cl.includes(s)||Cl.includes(r)){Oe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Oe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Oe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=Cu;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];jb=new Float32Array(1),Tp=new ft,ao=class{constructor(e,t,i=0,s=1/0){this.ray=new Ka(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Oe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Tp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tp),this}intersectObject(e,t=!0,i=[]){return Pu(e,this,i,t),i.sort(Ap),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Pu(e[s],this,i,t);return i.sort(Ap),i}};Iu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Om(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function $x(n){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,u=h.byteLength,g=n.createBuffer();n.bindBuffer(c,g),n.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let d=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,d);else{u.sort(s);let g=0;for(let p=1;p<u.length;p++){let v=u[g],f=u[p];f.start<=v.start+v.count+1?v.count=Math.max(v.count,f.start+f.count-v.start):(++g,u[g]=f)}u.length=g+1;for(let p=0,v=u.length;p<v;p++){let f=u[p];n.bufferSubData(h,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}function Yc(n,e,t){return new Mo(n,{minFilter:hs,generateMipmaps:e,type:yi,colorSpace:gi,depthBuffer:t})}function na(n,e,t){return new cn({name:n,uniforms:e,vertexShader:Ye.cube_vert,fragmentShader:t,side:_n,blending:ar,depthTest:!1,depthWrite:!1})}function gm(n){return na(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xm(n){return na(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function Ry(){return na("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function Py(n,e,t,i,s,r){let a=new qe(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,g=new WeakMap,p=null;function v(R){let E=R.isScene===!0?R.background:null;if(E&&E.isTexture){let _=E.mapping;(_===cs||_===Ns||_===lo||_===co)&&R.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=f(R):E=e.get(E)}return E}function f(R){let E=R.background,_=g.get(R);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},g.set(R,_));let T=R.backgroundBlurriness;if(_.texture!==E||_.version!==E.pmremVersion||_.blurriness!==T){let D=E.image;if(!(D&&(E.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;p===null&&(p=new md(n)),_.renderTarget=p.fromTexture(E,T,_.renderTarget),_.texture!==E&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),E.addEventListener("dispose",_.onTextureDispose),_.texture=E),_.version=E.pmremVersion,_.blurriness=T}return _.renderTarget.texture}function m(R){let E=!1,_=v(R);_===null?C(a,o):_&&_.isColor&&(C(_,1),E=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(R,E){let _=v(E);_&&_.isCubeTexture?(c===void 0&&(c=new Ft(new Yr(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:cr(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,D,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Cy.makeRotationFromEuler(E.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(km),c.material.toneMapped=st.getTransfer(_.colorSpace)!==ut,(h!==_||d!==_.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=n.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ft(new os(2,2),new cn({name:"BackgroundMaterial",uniforms:cr(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=st.getTransfer(_.colorSpace)!==ut,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=n.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function C(R,E){R.getRGB(Xc,ld(n)),t.buffers.color.setClear(Xc.r,Xc.g,Xc.b,E,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(R,E=1){a.set(R),o=E,C(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,C(a,o)},render:m,addToRenderList:y,dispose:w}}function Iy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(O,k,U,V,X){let j=!1,$=d(O,V,U,k);r!==$&&(r=$,c(r.object)),j=g(O,V,U,X),j&&p(O,V,U,X),X!==null&&e.update(X,n.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,w(O,k,U,V),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return n.createVertexArray()}function c(O){return n.bindVertexArray(O)}function h(O){return n.deleteVertexArray(O)}function d(O,k,U,V){let X=V.wireframe===!0,j=i[k.id];j===void 0&&(j={},i[k.id]=j);let $=O.isInstancedMesh===!0?O.id:0,ne=j[$];ne===void 0&&(ne={},j[$]=ne);let q=ne[U.id];q===void 0&&(q={},ne[U.id]=q);let ie=q[X];return ie===void 0&&(ie=u(l()),q[X]=ie),ie}function u(O){let k=[],U=[],V=[];for(let X=0;X<t;X++)k[X]=0,U[X]=0,V[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:U,attributeDivisors:V,object:O,attributes:{},index:null}}function g(O,k,U,V){let X=r.attributes,j=k.attributes,$=0,ne=U.getAttributes();for(let q in ne)if(ne[q].location>=0){let we=X[q],Ae=j[q];if(Ae===void 0&&(q==="instanceMatrix"&&O.instanceMatrix&&(Ae=O.instanceMatrix),q==="instanceColor"&&O.instanceColor&&(Ae=O.instanceColor)),we===void 0||we.attribute!==Ae||Ae&&we.data!==Ae.data)return!0;$++}return r.attributesNum!==$||r.index!==V}function p(O,k,U,V){let X={},j=k.attributes,$=0,ne=U.getAttributes();for(let q in ne)if(ne[q].location>=0){let we=j[q];we===void 0&&(q==="instanceMatrix"&&O.instanceMatrix&&(we=O.instanceMatrix),q==="instanceColor"&&O.instanceColor&&(we=O.instanceColor));let Ae={};Ae.attribute=we,we&&we.data&&(Ae.data=we.data),X[q]=Ae,$++}r.attributes=X,r.attributesNum=$,r.index=V}function v(){let O=r.newAttributes;for(let k=0,U=O.length;k<U;k++)O[k]=0}function f(O){m(O,0)}function m(O,k){let U=r.newAttributes,V=r.enabledAttributes,X=r.attributeDivisors;U[O]=1,V[O]===0&&(n.enableVertexAttribArray(O),V[O]=1),X[O]!==k&&(n.vertexAttribDivisor(O,k),X[O]=k)}function y(){let O=r.newAttributes,k=r.enabledAttributes;for(let U=0,V=k.length;U<V;U++)k[U]!==O[U]&&(n.disableVertexAttribArray(U),k[U]=0)}function C(O,k,U,V,X,j,$){$===!0?n.vertexAttribIPointer(O,k,U,X,j):n.vertexAttribPointer(O,k,U,V,X,j)}function w(O,k,U,V){v();let X=V.attributes,j=U.getAttributes(),$=k.defaultAttributeValues;for(let ne in j){let q=j[ne];if(q.location>=0){let ie=X[ne];if(ie===void 0&&(ne==="instanceMatrix"&&O.instanceMatrix&&(ie=O.instanceMatrix),ne==="instanceColor"&&O.instanceColor&&(ie=O.instanceColor)),ie!==void 0){let we=ie.normalized,Ae=ie.itemSize,Qe=e.get(ie);if(Qe===void 0)continue;let Q=Qe.buffer,Me=Qe.type,Ce=Qe.bytesPerElement,Ue=Me===n.INT||Me===n.UNSIGNED_INT||ie.gpuType===lc;if(ie.isInterleavedBufferAttribute){let Se=ie.data,$e=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,Bt=ie.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let ke=0;ke<q.locationSize;ke++)m(q.location+ke,Se.meshPerAttribute);O.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let ke=0;ke<q.locationSize;ke++)f(q.location+ke);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let ke=0;ke<q.locationSize;ke++)C(q.location+ke,Ae/q.locationSize,Me,we,$e*Ce,(Bt+Ae/q.locationSize*ke)*Ce,Ue)}else{if(ie.isInstancedBufferAttribute){for(let Se=0;Se<q.locationSize;Se++)m(q.location+Se,ie.meshPerAttribute);O.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Se=0;Se<q.locationSize;Se++)f(q.location+Se);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let Se=0;Se<q.locationSize;Se++)C(q.location+Se,Ae/q.locationSize,Me,we,Ae*Ce,Ae/q.locationSize*Se*Ce,Ue)}}else if($!==void 0){let we=$[ne];if(we!==void 0)switch(we.length){case 2:n.vertexAttrib2fv(q.location,we);break;case 3:n.vertexAttrib3fv(q.location,we);break;case 4:n.vertexAttrib4fv(q.location,we);break;default:n.vertexAttrib1fv(q.location,we)}}}}y()}function R(){D();for(let O in i){let k=i[O];for(let U in k){let V=k[U];for(let X in V){let j=V[X];for(let $ in j)h(j[$].object),delete j[$];delete V[X]}}delete i[O]}}function E(O){if(i[O.id]===void 0)return;let k=i[O.id];for(let U in k){let V=k[U];for(let X in V){let j=V[X];for(let $ in j)h(j[$].object),delete j[$];delete V[X]}}delete i[O.id]}function _(O){for(let k in i){let U=i[k];for(let V in U){let X=U[V];if(X[O.id]===void 0)continue;let j=X[O.id];for(let $ in j)h(j[$].object),delete j[$];delete X[O.id]}}}function T(O){for(let k in i){let U=i[k],V=O.isInstancedMesh===!0?O.id:0,X=U[V];if(X!==void 0){for(let j in X){let $=X[j];for(let ne in $)h($[ne].object),delete $[ne];delete X[j]}delete U[V],Object.keys(U).length===0&&delete i[k]}}}function D(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:P,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:f,disableUnusedAttributes:y}}function Ly(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let g=0;g<h;g++)u+=c[g];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ny(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Mi&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let T=_===yi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Ln&&_!==Nn&&!T&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ve("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:g,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:y,maxVaryings:C,maxFragmentUniforms:w,maxSamples:R,samples:E}}function Dy(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Gn,o=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let g=d.length!==0||u||i!==0||s;return s=u,i=d.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,g){let p=d.clippingPlanes,v=d.clipIntersection,f=d.clipShadows,m=n.get(d);if(!s||p===null||p.length===0||r&&!f)r?h(null):c();else{let y=r?0:i,C=y*4,w=m.clippingState||null;l.value=w,w=h(p,u,C,g);for(let R=0;R!==C;++R)w[R]=t[R];m.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,g,p){let v=d!==null?d.length:0,f=null;if(v!==0){if(f=l.value,p!==!0||f===null){let m=g+v*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(f===null||f.length<m)&&(f=new Float32Array(m));for(let C=0,w=g;C!==v;++C,w+=4)a.copy(d[C]).applyMatrix4(y,o),a.normal.toArray(f,w),f[w+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,f}}function zy(){return na("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bm}u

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
	`)}function Vy(){return na("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zm}},`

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
	`)}function Hy(){return na("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Fy}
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
	`)}function Gy(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,g=!1){return u==null?null:g?a(u):r(u)}function r(u){if(u&&u.isTexture){let g=u.mapping;if(g===lo||g===co)if(e.has(u)){let p=e.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let v=new Mo(p.height);return v.fromEquirectangularTexture(n,u),e.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let g=u.mapping,p=g===lo||g===co,v=g===cs||g===Ns;if(p||v){let f=t.get(u),m=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new Zc(n)),f=p?i.fromEquirectangular(u,f):i.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,t.set(u,f),f.texture;if(f!==void 0)return f.texture;{let y=u.image;return p&&y&&y.height>0||v&&y&&l(y)?(i===null&&(i=new Zc(n)),f=p?i.fromEquirectangular(u):i.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,t.set(u,f),u.addEventListener("dispose",h),f.texture):null}}}return u}function o(u,g){return g===lo?u.mapping=cs:g===co&&(u.mapping=Ns),u}function l(u){let g=0,p=6;for(let v=0;v<p;v++)u[v]!==void 0&&g++;return g===p}function c(u){let g=u.target;g.removeEventListener("dispose",c);let p=e.get(g);p!==void 0&&(e.delete(g),p.dispose())}function h(u){let g=u.target;g.removeEventListener("dispose",h);let p=t.get(g);p!==void 0&&(t.delete(g),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Wy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Fi("WebGLRenderer: "+i+" extension not supported."),s}}}function Xy(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let f in p.attributes)e.remove(p.attributes[f]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(e.remove(v),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(p){let v=p.attributes;for(let f in v)e.update(v[f],n.ARRAY_BUFFER)}function d(p){let v=p.index,f=p.attributes.position,m=0;if(f===void 0)return;let y=v!==null?v.count:f.count-1,C=f.count>=65535?Ja:Za,w=new C(Math.ceil(y/3)*6,1),R=w.array;if(v!==null){let _=v.array;m=v.version;for(let T=0,D=0;T<y;T+=3){let P=_[T+0],O=_[T+1],k=_[T+2];R[D++]=P,R[D++]=O,R[D++]=O,R[D++]=k,R[D++]=k,R[D++]=P}}else{m=f.version;for(let _=0,T=0;_<y;_+=3){let D=_+0,P=_+1,O=_+2;R[T++]=D,R[T++]=P,R[T++]=P,R[T++]=O,R[T++]=O,R[T++]=D}}w.version=m;let E=r.get(p);E&&e.remove(E),r.set(p,w)}function u(p){let v=r.get(p);if(v){let f=p.index;f!==null&&v.version<f.version&&d(p)}else d(p);return r.get(p)}function g(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:g}}function $y(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*a),t.update(u,i,1)}function c(d,u,g){g!==0&&(n.drawElementsInstanced(i,u,r,d*a,g),t.update(u,i,g))}function h(d,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,g);let v=0;for(let f=0;f<g;f++)v+=u[f];t.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function qy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Oe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Yy(n,e,t){let i=new WeakMap,s=new mt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let D=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let g=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],C=0;g===!0&&(C=1),p===!0&&(C=2),v===!0&&(C=3);let w=o.attributes.position.count*C,R=1;w>e.maxTextureSize&&(R=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let E=new Float32Array(w*R*4*d),_=new qa(E,w,R,d);_.type=Nn,_.needsUpdate=!0;let T=C*4;for(let P=0;P<d;P++){let O=f[P],k=m[P],U=y[P],V=w*R*4*P;for(let X=0;X<O.count;X++){let j=X*T;g===!0&&(s.fromBufferAttribute(O,X),E[V+j+0]=s.x,E[V+j+1]=s.y,E[V+j+2]=s.z,E[V+j+3]=0),p===!0&&(s.fromBufferAttribute(k,X),E[V+j+4]=s.x,E[V+j+5]=s.y,E[V+j+6]=s.z,E[V+j+7]=0),v===!0&&(s.fromBufferAttribute(U,X),E[V+j+8]=s.x,E[V+j+9]=s.y,E[V+j+10]=s.z,E[V+j+11]=U.itemSize===4?s.w:1)}}u={count:d,texture:_,size:new Xe(w,R)},i.set(o,u),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let v=0;v<c.length;v++)g+=c[v];let p=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Zy(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}function Ky(n,e,t,i,s,r){let a=new gn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Pn;h.setAttribute("position",new Ht([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ht([0,2,0,0,2,0],2));let d=new Xl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ft(h,d),g=new ls(-1,1,1,-1,0,1),p=null,v=null,f=!1,m,y=null,C=[],w=!1,R=performance.now();this.setSize=function(E,_){a.setSize(E,_),o!==null&&o.setSize(E,_),l!==null&&l.setSize(E,_);for(let T=0;T<C.length;T++){let D=C[T];D.setSize&&D.setSize(E,_)}},this.setEffects=function(E){C=E,w=C.length>0&&C[0].isRenderPass===!0;let _=a.width,T=a.height;C.length>0&&o===null&&(o=new gn(_,T,{type:yi,depthBuffer:!1,stencilBuffer:!1}),l=new gn(_,T,{type:yi,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&C.some(P=>P.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new xi(_,T),r===!0&&(c.format=Vi,c.type=lr)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let P=0;P<C.length;P++){let O=C[P];O.setSize&&O.setSize(_,T),D&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(E,_){if(f||E.toneMapping===zi&&C.length===0)return!1;if(y=_,_!==null){let T=_.width,D=_.height;(a.width!==T||a.height!==D)&&this.setSize(T,D)}return w===!1&&E.setRenderTarget(a),m=E.toneMapping,E.toneMapping=zi,!0},this.hasRenderPass=function(){return w},this.end=function(E){E.toneMapping=m,f=!0;let _=performance.now(),T=(_-R)/1e3;R=_;let D=a,P=o;for(let O=0;O<C.length;O++){let k=C[O];k.enabled!==!1&&(k.render(E,P,D,T),k.needsSwap!==!1&&(D=P,P=P===o?l:o))}if(p!==E.outputColorSpace||v!==E.toneMapping){p=E.outputColorSpace,v=E.toneMapping,d.defines={},st.getTransfer(p)===ut&&(d.defines.SRGB_TRANSFER="");let O=Jy[v];O&&(d.defines[O]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=D.texture,E.setRenderTarget(y),E.render(u,g),y=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}function ia(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=ym[s];if(r===void 0&&(r=new Float32Array(s),ym[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Yt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Kc(n,e){let t=Mm[e];t===void 0&&(t=new Int32Array(e),Mm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function jy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Qy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2fv(this.addr,e),Yt(t,e)}}function eM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;n.uniform3fv(this.addr,e),Yt(t,e)}}function tM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4fv(this.addr,e),Yt(t,e)}}function nM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,i))return;wm.set(i),n.uniformMatrix2fv(this.addr,!1,wm),Yt(t,i)}}function iM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,i))return;bm.set(i),n.uniformMatrix3fv(this.addr,!1,bm),Yt(t,i)}}function sM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,i))return;Sm.set(i),n.uniformMatrix4fv(this.addr,!1,Sm),Yt(t,i)}}function rM(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function aM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2iv(this.addr,e),Yt(t,e)}}function oM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3iv(this.addr,e),Yt(t,e)}}function lM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4iv(this.addr,e),Yt(t,e)}}function cM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function hM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2uiv(this.addr,e),Yt(t,e)}}function uM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3uiv(this.addr,e),Yt(t,e)}}function dM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4uiv(this.addr,e),Yt(t,e)}}function jc(n){return n.version===0&&(n.compareFunction=nd,n.needsUpdate=!0),n}function fM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=jc(Hm):r=Vm,t.setTexture2D(e||r,s)}function pM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Xm,s)}function mM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=jc(Gm):r=$m,t.setTextureCube(e||r,s)}function gM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Wm,s)}function xM(n){switch(n){case 5126:return jy;case 35664:return Qy;case 35665:return eM;case 35666:return tM;case 35674:return nM;case 35675:return iM;case 35676:return sM;case 5124:case 35670:return rM;case 35667:case 35671:return aM;case 35668:case 35672:return oM;case 35669:case 35673:return lM;case 5125:return cM;case 36294:return hM;case 36295:return uM;case 36296:return dM;case 35678:case 36198:case 36298:case 36306:case 35682:return fM;case 35679:case 36299:case 36307:return pM;case 35680:case 36300:case 36308:case 36293:return mM;case 36289:case 36303:case 36311:case 36292:return gM}}function _M(n,e){n.uniform1fv(this.addr,e)}function vM(n,e){let t=ia(e,this.size,2);n.uniform2fv(this.addr,t)}function yM(n,e){let t=ia(e,this.size,3);n.uniform3fv(this.addr,t)}function MM(n,e){let t=ia(e,this.size,4);n.uniform4fv(this.addr,t)}function SM(n,e){let t=ia(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function bM(n,e){let t=ia(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function wM(n,e){let t=ia(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function EM(n,e){n.uniform1iv(this.addr,e)}function TM(n,e){n.uniform2iv(this.addr,e)}function AM(n,e){n.uniform3iv(this.addr,e)}function RM(n,e){n.uniform4iv(this.addr,e)}function CM(n,e){n.uniform1uiv(this.addr,e)}function PM(n,e){n.uniform2uiv(this.addr,e)}function IM(n,e){n.uniform3uiv(this.addr,e)}function LM(n,e){n.uniform4uiv(this.addr,e)}function NM(n,e,t){let i=this.cache,s=e.length,r=Kc(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=jc(Hm):a=Vm;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function DM(n,e,t){let i=this.cache,s=e.length,r=Kc(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Xm,r[a])}function UM(n,e,t){let i=this.cache,s=e.length,r=Kc(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=jc(Gm):a=$m;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function FM(n,e,t){let i=this.cache,s=e.length,r=Kc(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Wm,r[a])}function OM(n){switch(n){case 5126:return _M;case 35664:return vM;case 35665:return yM;case 35666:return MM;case 35674:return SM;case 35675:return bM;case 35676:return wM;case 5124:case 35670:return EM;case 35667:case 35671:return TM;case 35668:case 35672:return AM;case 35669:case 35673:return RM;case 5125:return CM;case 36294:return PM;case 36295:return IM;case 36296:return LM;case 35678:case 36198:case 36298:case 36306:case 35682:return NM;case 35679:case 36299:case 36307:return DM;case 35680:case 36300:case 36308:case 36293:return UM;case 36289:case 36303:case 36311:case 36292:return FM}}function Em(n,e){n.seq.push(e),n.map[e.id]=e}function kM(n,e,t){let i=n.name,s=i.length;for(fd.lastIndex=0;;){let r=fd.exec(i),a=fd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Em(t,c===void 0?new gd(o,n,e):new xd(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new _d(o),Em(t,d)),t=d}}}function Tm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function VM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function HM(n){st._getMatrix(Am,st.workingColorSpace,n);let e=`mat3( ${Am.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case Xa:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Rm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+VM(n.getShaderSource(e),o)}else return r}function GM(n,e){let t=HM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function XM(n,e){let t=WM[e];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function $M(){st.getLuminanceCoefficients($c);let n=$c.x.toFixed(4),e=$c.y.toFixed(4),t=$c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yo).join(`
`)}function YM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function ZM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function yo(n){return n!==""}function Cm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Pm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function vd(n){return n.replace(JM,KM)}function KM(n,e){let t=Ye[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return vd(t)}function Im(n){return n.replace(jM,QM)}function QM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lm(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function tS(n){return eS[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function iS(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":nS[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function rS(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":sS[n.combine]||"ENVMAP_BLENDING_NONE"}function aS(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=tS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=iS(t),d=rS(t),u=qM(t),g=YM(r),p=s.createProgram(),v,f,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(yo).join(`
`),v.length>0&&(v+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(yo).join(`
`),f.length>0&&(f+=`
`)):(v=[Lm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yo).join(`
`),f=[Lm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zi?"#define TONE_MAPPING":"",t.toneMapping!==zi?Ye.tonemapping_pars_fragment:"",t.toneMapping!==zi?XM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,GM("linearToOutputTexel",t.outputColorSpace),$M(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(yo).join(`
`)),a=vd(a),a=Cm(a,t),a=Pm(a,t),o=vd(o),o=Cm(o,t),o=Pm(o,t),a=Im(a),o=Im(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,f=["#define varying in",t.glslVersion===id?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===id?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=m+v+a,C=m+f+o,w=Tm(s,s.VERTEX_SHADER,y),R=Tm(s,s.FRAGMENT_SHADER,C);s.attachShader(p,w),s.attachShader(p,R),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(P){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(p)||"",k=s.getShaderInfoLog(w)||"",U=s.getShaderInfoLog(R)||"",V=O.trim(),X=k.trim(),j=U.trim(),$=!0,ne=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,w,R);else{let q=Rm(s,w,"vertex"),ie=Rm(s,R,"fragment");Oe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+V+`
`+q+`
`+ie)}else V!==""?Ve("WebGLProgram: Program Info Log:",V):(X===""||j==="")&&(ne=!1);ne&&(P.diagnostics={runnable:$,programLog:V,vertexShader:{log:X,prefix:v},fragmentShader:{log:j,prefix:f}})}s.deleteShader(w),s.deleteShader(R),_=new ta(s,p),T=ZM(s,p)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(p,BM)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=R,this}function lS(n){return n===Ds||n===mo||n===go}function cS(n,e,t,i,s,r){let a=new Gr,o=new yd,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,T,D,P,O,k){let U=P.fog,V=O.geometry,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,j=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,$=e.get(_.envMap||X,j),ne=u[_.type],q=i.precision;_.precision!==null&&(q=i.getMaxPrecision(_.precision),q!==_.precision&&Ve("WebGLProgram.getParameters:",_.precision,"not supported, using",q,"instead."));let ie=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,we=ie!==void 0?ie.length:0,Ae=0;V.morphAttributes.position!==void 0&&(Ae=1),V.morphAttributes.normal!==void 0&&(Ae=2),V.morphAttributes.color!==void 0&&(Ae=3);let Qe,Q,Me,Ce;if(ne){let ve=Gi[ne];Qe=ve.vertexShader,Q=ve.fragmentShader}else{Qe=_.vertexShader,Q=_.fragmentShader;let ve=o.getVertexShaderStage(_),Ke=o.getFragmentShaderStage(_);o.update(_,ve,Ke),Me=ve.id,Ce=Ke.id}let Ue=n.getRenderTarget(),Se=n.state.buffers.depth.getReversed(),$e=O.isInstancedMesh===!0,Bt=O.isBatchedMesh===!0,ke=!!_.map,dt=!!_.matcap,Et=!!$,nt=Et&&$.isPMREMTexture===!0,Qt=!!_.aoMap,It=!!_.lightMap,Jn=!!_.bumpMap&&_.wireframe===!1,Tt=!!_.normalMap,ci=!!_.displacementMap,en=!!_.emissiveMap,zn=!!_.metalnessMap,Kn=!!_.roughnessMap,jn=_.anisotropy>0,F=_.clearcoat>0,Qn=_.diffuseRoughness>0,At=_.dispersion>0,Rt=_.retroreflectivity>0,de=_.iridescence>0,Gt=_.sheen>0,Be=_.transmission>0,We=jn&&!!_.anisotropyMap,A=F&&!!_.clearcoatMap,M=F&&!!_.clearcoatNormalMap,B=F&&!!_.clearcoatRoughnessMap,se=Qn&&!!_.diffuseRoughnessMap,ee=de&&!!_.iridescenceMap,he=de&&!!_.iridescenceThicknessMap,fe=Gt&&!!_.sheenColorMap,Z=Gt&&!!_.sheenRoughnessMap,J=!!_.specularMap,ue=!!_.specularColorMap,Re=!!_.specularIntensityMap,I=Be&&!!_.transmissionMap,Y=Be&&!!_.thicknessMap,re=!!_.gradientMap,le=!!_.alphaMap,ge=_.alphaTest>0,_e=!!_.alphaHash,ze=!!_.extensions,ae=zi;_.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(ae=n.toneMapping);let Ze=nt?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,Ne={shaderID:ne,shaderType:_.type,shaderName:_.name,vertexShader:Qe,fragmentShader:Q,defines:_.defines,customVertexShaderID:Me,customFragmentShaderID:Ce,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:q,batching:Bt,batchingColor:Bt&&O._colorsTexture!==null,instancing:$e,instancingColor:$e&&O.instanceColor!==null,instancingMorph:$e&&O.morphTexture!==null,outputColorSpace:Ue===null?n.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:ke,matcap:dt,envMap:Et,envMapMode:Et&&$.mapping,envMapPMREM:nt,envMapMaxLod:nt?Ze.length-1:null,envMapSize:nt?Ze[0].width:null,aoMap:Qt,lightMap:It,bumpMap:Jn,normalMap:Tt,displacementMap:ci,emissiveMap:en,normalMapObjectSpace:Tt&&_.normalMapType===Qp,normalMapTangentSpace:Tt&&_.normalMapType===xo,packedNormalMap:Tt&&_.normalMapType===xo&&lS(_.normalMap.format),metalnessMap:zn,roughnessMap:Kn,anisotropy:jn,anisotropyMap:We,clearcoat:F,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:B,diffuseRoughness:Qn,diffuseRoughnessMap:se,dispersion:At,retroreflection:Rt,iridescence:de,iridescenceMap:ee,iridescenceThicknessMap:he,sheen:Gt,sheenColorMap:fe,sheenRoughnessMap:Z,specularMap:J,specularColorMap:ue,specularIntensityMap:Re,transmission:Be,transmissionMap:I,thicknessMap:Y,gradientMap:re,opaque:_.transparent===!1&&_.blending===jr&&_.alphaToCoverage===!1,alphaMap:le,alphaTest:ge,alphaHash:_e,combine:_.combine,mapUv:ke&&g(_.map.channel),aoMapUv:Qt&&g(_.aoMap.channel),lightMapUv:It&&g(_.lightMap.channel),bumpMapUv:Jn&&g(_.bumpMap.channel),normalMapUv:Tt&&g(_.normalMap.channel),displacementMapUv:ci&&g(_.displacementMap.channel),emissiveMapUv:en&&g(_.emissiveMap.channel),metalnessMapUv:zn&&g(_.metalnessMap.channel),roughnessMapUv:Kn&&g(_.roughnessMap.channel),anisotropyMapUv:We&&g(_.anisotropyMap.channel),clearcoatMapUv:A&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&g(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&g(_.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:he&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:Z&&g(_.sheenRoughnessMap.channel),specularMapUv:J&&g(_.specularMap.channel),specularColorMapUv:ue&&g(_.specularColorMap.channel),specularIntensityMapUv:Re&&g(_.specularIntensityMap.channel),transmissionMapUv:I&&g(_.transmissionMap.channel),thicknessMapUv:Y&&g(_.thicknessMap.channel),alphaMapUv:le&&g(_.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Tt||jn),vertexNormals:!!V.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!V.attributes.uv&&(ke||le),fog:!!U,useFog:_.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||V.attributes.normal===void 0&&Tt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Se,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:Ae,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(ve=>ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:ae,decodeVideoTexture:ke&&_.map.isVideoTexture===!0&&st.getTransfer(_.map.colorSpace)===ut,decodeVideoTextureEmissive:en&&_.emissiveMap.isVideoTexture===!0&&st.getTransfer(_.emissiveMap.colorSpace)===ut,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===In,flipSided:_.side===_n,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ze&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&_.extensions.multiDraw===!0||Bt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ne.vertexUv1s=l.has(1),Ne.vertexUv2s=l.has(2),Ne.vertexUv3s=l.has(3),l.clear(),Ne}function v(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let D in _.defines)T.push(D),T.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(f(T,_),m(T,_)),T.push(_.customProgramCacheKey),T.join()}function f(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function m(_,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){let T=u[_.type],D;if(T){let P=Gi[T];D=Wc.clone(P.uniforms)}else D=_.uniforms;return D}function C(_,T){let D=h.get(T);return D!==void 0?++D.usedTimes:(D=new aS(n,T,_,s),c.push(D),h.set(T,D)),D}function w(_){if(--_.usedTimes===0){let T=c.indexOf(_);c[T]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function R(_){o.remove(_)}function E(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:y,acquireProgram:C,releaseProgram:w,releaseShaderCache:R,programs:c,dispose:E}}function hS(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function uS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Nm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Dm(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let g=0;return u.isInstancedMesh&&(g+=2),u.isSkinnedMesh&&(g+=1),g}function o(u,g,p,v,f,m){let y=n[e];return y===void 0?(y={id:u.id,object:u,geometry:g,material:p,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:f,group:m},n[e]=y):(y.id=u.id,y.object=u,y.geometry=g,y.material=p,y.materialVariant=a(u),y.groupOrder=v,y.renderOrder=u.renderOrder,y.z=f,y.group=m),e++,y}function l(u,g,p,v,f,m,y){y.reversedDepth===!0&&(f=-f);let C=o(u,g,p,v,f,m);p.transmission>0?i.push(C):p.transparent===!0?s.push(C):t.push(C)}function c(u,g,p,v,f,m){let y=o(u,g,p,v,f,m);p.transmission>0?i.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function h(u,g){t.length>1&&t.sort(u||uS),i.length>1&&i.sort(g||Nm),s.length>1&&s.sort(g||Nm)}function d(){for(let u=e,g=n.length;u<g;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function dS(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Dm,n.set(i,[a])):s>=r.length?(a=new Dm,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function fS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new qe};break;case"SpotLight":t={position:new N,direction:new N,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function pS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function gS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function xS(n){let e=new fS,t=pS(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new ft,a=new ft;function o(c){let h=0,d=0,u=0,g=0,p=0,v=0,f=0,m=0,y=0,C=0,w=0,R=0,E=0,_=0,T=0,D=0;c.sort(gS);for(let O=0,k=c.length;O<k;O++){let U=c[O],V=U.color,X=U.intensity,j=U.distance,$=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Ds?$=U.shadow.map.texture:$=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=V.r*X,d+=V.g*X,u+=V.b*X;else if(U.isSunLight){let ne=e.get(U);if(ne.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let q=U.shadow,ie=t.get(U);ie.shadowIntensity=q.intensity,ie.shadowBias=q.bias,ie.shadowNormalBias=q.normalBias,ie.shadowRadius=q.radius,ie.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[p]=ie,i.sunShadowMap[p]=$;let we=q.getViewportCount();for(let Ae=0;Ae<we;Ae++)i.sunShadowMatrix[v+Ae]=q.getMatrix(Ae),i.sunShadowCascade[v+Ae]=q._cascadeData[Ae];v+=we,p++}i.sun[g]=ne,g++}else if(U.isDirectionalLight){let ne=e.get(U);if(ne.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let q=U.shadow,ie=t.get(U);ie.shadowIntensity=q.intensity,ie.shadowBias=q.bias,ie.shadowNormalBias=q.normalBias,ie.shadowRadius=q.radius,ie.shadowMapSize=q.mapSize,i.directionalShadow[f]=ie,i.directionalShadowMap[f]=$,i.directionalShadowMatrix[f]=U.shadow.matrix,R++}i.directional[f]=ne,f++}else if(U.isSpotLight){let ne=e.get(U);ne.position.setFromMatrixPosition(U.matrixWorld),ne.color.copy(V).multiplyScalar(X),ne.distance=j,ne.coneCos=Math.cos(U.angle),ne.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),ne.decay=U.decay,i.spot[y]=ne;let q=U.shadow;if(U.map&&(i.spotLightMap[T]=U.map,T++,q.updateMatrices(U),U.castShadow&&D++),i.spotLightMatrix[y]=q.matrix,U.castShadow){let ie=t.get(U);ie.shadowIntensity=q.intensity,ie.shadowBias=q.bias,ie.shadowNormalBias=q.normalBias,ie.shadowRadius=q.radius,ie.shadowMapSize=q.mapSize,i.spotShadow[y]=ie,i.spotShadowMap[y]=$,_++}y++}else if(U.isRectAreaLight){let ne=e.get(U);ne.color.copy(V).multiplyScalar(X),ne.halfWidth.set(U.width*.5,0,0),ne.halfHeight.set(0,U.height*.5,0),i.rectArea[C]=ne,C++}else if(U.isPointLight){let ne=e.get(U);if(ne.color.copy(U.color).multiplyScalar(U.intensity),ne.distance=U.distance,ne.decay=U.decay,U.castShadow){let q=U.shadow,ie=t.get(U);ie.shadowIntensity=q.intensity,ie.shadowBias=q.bias,ie.shadowNormalBias=q.normalBias,ie.shadowRadius=q.radius,ie.shadowMapSize=q.mapSize,ie.shadowCameraNear=q.camera.near,ie.shadowCameraFar=q.camera.far,i.pointShadow[m]=ie,i.pointShadowMap[m]=$,i.pointShadowMatrix[m]=U.shadow.matrix,E++}i.point[m]=ne,m++}else if(U.isHemisphereLight){let ne=e.get(U);ne.skyColor.copy(U.color).multiplyScalar(X),ne.groundColor.copy(U.groundColor).multiplyScalar(X),i.hemi[w]=ne,w++}}C>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let P=i.hash;(P.sunLength!==g||P.directionalLength!==f||P.pointLength!==m||P.spotLength!==y||P.rectAreaLength!==C||P.hemiLength!==w||P.numSunShadows!==p||P.numDirectionalShadows!==R||P.numPointShadows!==E||P.numSpotShadows!==_||P.numSpotMaps!==T)&&(i.sun.length=g,i.directional.length=f,i.spot.length=y,i.rectArea.length=C,i.point.length=m,i.hemi.length=w,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+T-D,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=D,P.sunLength=g,P.directionalLength=f,P.pointLength=m,P.spotLength=y,P.rectAreaLength=C,P.hemiLength=w,P.numSunShadows=p,P.numDirectionalShadows=R,P.numPointShadows=E,P.numSpotShadows=_,P.numSpotMaps=T,i.version=mS++)}function l(c,h){let d=0,u=0,g=0,p=0,v=0,f=0,m=h.matrixWorldInverse;for(let y=0,C=c.length;y<C;y++){let w=c[y];if(w.isSunLight){let R=i.sun[d];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(m),d++}else if(w.isDirectionalLight){let R=i.directional[u];R.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),u++}else if(w.isSpotLight){let R=i.spot[p];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),p++}else if(w.isRectAreaLight){let R=i.rectArea[v];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),R.halfWidth.set(w.width*.5,0,0),R.halfHeight.set(0,w.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),v++}else if(w.isPointLight){let R=i.point[g];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(m),g++}else if(w.isHemisphereLight){let R=i.hemi[f];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(m),f++}}}return{setup:o,setupView:l,state:i}}function Um(n){let e=new xS(n),t=[],i=[],s=[];function r(d){h.camera=d,t.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function _S(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Um(n),e.set(s,[o])):r>=a.length?(o=new Um(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}function bS(n,e,t){let i=new Cs,s=new Xe,r=new Xe,a=new mt,o=new $l,l=new ql,c={},h=t.maxTextureSize,d={[_i]:_n,[_n]:_i,[In]:In},u=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:vS,fragmentShader:yS}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let p=new Pn;p.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ft(p,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rr;let m=this.type;this.render=function(E,_,T){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||E.length===0)return;this.type===Pp&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=rr);let D=n.getRenderTarget(),P=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),k=n.state;k.setBlending(ar),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let U=m!==this.type;U&&_.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(X=>X.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,X=E.length;V<X;V++){let j=E[V],$=j.shadow;if($===void 0){Ve("WebGLShadowMap:",j,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let ne=$.getFrameExtents();s.multiply(ne),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ne.x),s.x=r.x*ne.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ne.y),s.y=r.y*ne.y,$.mapSize.y=r.y));let q=n.state.buffers.depth.getReversed();if($.camera._reversedDepth=q,$.map===null||U===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===Kr){if(j.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new gn(s.x,s.y,{format:Ds,type:yi,minFilter:tn,magFilter:tn,generateMipmaps:!1}),$.map.texture.name=j.name+".shadowMap",$.map.depthTexture=new xi(s.x,s.y,Nn),$.map.depthTexture.name=j.name+".shadowMapDepth",$.map.depthTexture.format=Oi,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Pt,$.map.depthTexture.magFilter=Pt}else j.isPointLight?($.map=new Mo(s.x),$.map.depthTexture=new Qa(s.x,vi)):($.map=new gn(s.x,s.y),$.map.depthTexture=new xi(s.x,s.y,vi)),$.map.depthTexture.name=j.name+".shadowMap",$.map.depthTexture.format=Oi,this.type===rr?($.map.depthTexture.compareFunction=q?td:ed,$.map.depthTexture.minFilter=tn,$.map.depthTexture.magFilter=tn):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Pt,$.map.depthTexture.magFilter=Pt);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let ie=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();j.isPointLight!==!0&&$.updateMatrices(j,T);let we=($.camera.layers.mask&4294967294)!==0?$.camera.layers:T.layers;for(let Ae=0;Ae<ie;Ae++){let Qe=$.getCamera(Ae);if(j.isPointLight){let Q=$.camera,Me=$.matrix,Ce=j.distance||Q.far;Ce!==Q.far&&(Q.far=Ce,Q.updateProjectionMatrix()),vo.setFromMatrixPosition(j.matrixWorld),Q.position.copy(vo),pd.copy(Q.position),pd.add(MS[Ae]),Q.up.copy(SS[Ae]),Q.lookAt(pd),Q.updateMatrixWorld(),Me.makeTranslation(-vo.x,-vo.y,-vo.z),Fm.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),$._frustum.setFromProjectionMatrix(Fm,Q.coordinateSystem,Q.reversedDepth)}if($.map.isWebGLCubeRenderTarget)n.setRenderTarget($.map,Ae),n.clear();else{Ae===0&&(n.setRenderTarget($.map),n.clear());let Q=$.getViewport(Ae);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),k.viewport(a)}i=$.getFrustum(Ae),w(_,T,Qe,j,we,this.type)}$.isPointLightShadow!==!0&&this.type===Kr&&y($,T),$.needsUpdate=!1}m=this.type,f.needsUpdate=!1,n.setRenderTarget(D,P,O)};function y(E,_){let T=e.update(v);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,g.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),E.mapPass===null?E.mapPass=new gn(s.x,s.y,{format:Ds,type:yi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(_,null,T,u,v,null),g.uniforms.shadow_pass.value=E.mapPass.texture,g.uniforms.resolution.value.set(E.map.width,E.map.height),g.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(_,null,T,g,v,null)}function C(E,_,T,D){let P=null,O=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(O!==void 0)P=O;else if(P=T.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let k=P.uuid,U=_.uuid,V=c[k];V===void 0&&(V={},c[k]=V);let X=V[U];X===void 0&&(X=P.clone(),V[U]=X,_.addEventListener("dispose",R)),P=X}if(P.visible=_.visible,P.wireframe=_.wireframe,D===Kr?P.side=_.shadowSide!==null?_.shadowSide:_.side:P.side=_.shadowSide!==null?_.shadowSide:d[_.side],P.alphaMap=_.alphaMap,P.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,P.map=_.map,P.clipShadows=_.clipShadows,P.clippingPlanes=_.clippingPlanes,P.clipIntersection=_.clipIntersection,P.displacementMap=_.displacementMap,P.displacementScale=_.displacementScale,P.displacementBias=_.displacementBias,P.wireframeLinewidth=_.wireframeLinewidth,P.linewidth=_.linewidth,T.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let k=n.properties.get(P);k.light=T}return P}function w(E,_,T,D,P,O){if(E.visible===!1)return;if(E.layers.test(P)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&O===Kr)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let V=e.update(E),X=E.material;if(Array.isArray(X)){let j=V.groups;for(let $=0,ne=j.length;$<ne;$++){let q=j[$],ie=X[q.materialIndex];if(ie&&ie.visible){let we=C(E,ie,D,O);E.onBeforeShadow(n,E,_,T,V,we,q),n.renderBufferDirect(T,null,V,we,E,q),E.onAfterShadow(n,E,_,T,V,we,q)}}}else if(X.visible){let j=C(E,X,D,O);E.onBeforeShadow(n,E,_,T,V,j,null),n.renderBufferDirect(T,null,V,j,E,null),E.onAfterShadow(n,E,_,T,V,j,null)}}let U=E.children;for(let V=0,X=U.length;V<X;V++)w(U[V],_,T,D,P,O)}function R(E){E.target.removeEventListener("dispose",R);for(let T in c){let D=c[T],P=E.target.uuid;P in D&&(D[P].dispose(),delete D[P])}}}function wS(n,e){function t(){let I=!1,Y=new mt,re=null,le=new mt(0,0,0,0);return{setMask:function(ge){re!==ge&&!I&&(n.colorMask(ge,ge,ge,ge),re=ge)},setLocked:function(ge){I=ge},setClear:function(ge,_e,ze,ae,Ze){Ze===!0&&(ge*=ae,_e*=ae,ze*=ae),Y.set(ge,_e,ze,ae),le.equals(Y)===!1&&(n.clearColor(ge,_e,ze,ae),le.copy(Y))},reset:function(){I=!1,re=null,le.set(-1,0,0,0)}}}function i(){let I=!1,Y=!1,re=null,le=null,ge=null;return{setReversed:function(_e){if(Y!==_e){let ze=e.get("EXT_clip_control");_e?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),Y=_e;let ae=ge;ge=null,this.setClear(ae)}},getReversed:function(){return Y},setTest:function(_e){_e?Se(n.DEPTH_TEST):$e(n.DEPTH_TEST)},setMask:function(_e){re!==_e&&!I&&(n.depthMask(_e),re=_e)},setFunc:function(_e){if(Y&&(_e=hm[_e]),le!==_e){switch(_e){case Ll:n.depthFunc(n.NEVER);break;case Nl:n.depthFunc(n.ALWAYS);break;case Dl:n.depthFunc(n.LESS);break;case Rs:n.depthFunc(n.LEQUAL);break;case Ul:n.depthFunc(n.EQUAL);break;case Fl:n.depthFunc(n.GEQUAL);break;case Or:n.depthFunc(n.GREATER);break;case Ol:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}le=_e}},setLocked:function(_e){I=_e},setClear:function(_e){ge!==_e&&(ge=_e,Y&&(_e=1-_e),n.clearDepth(_e))},reset:function(){I=!1,re=null,le=null,ge=null,Y=!1}}}function s(){let I=!1,Y=null,re=null,le=null,ge=null,_e=null,ze=null,ae=null,Ze=null;return{setTest:function(Ne){I||(Ne?Se(n.STENCIL_TEST):$e(n.STENCIL_TEST))},setMask:function(Ne){Y!==Ne&&!I&&(n.stencilMask(Ne),Y=Ne)},setFunc:function(Ne,ve,Ke){(re!==Ne||le!==ve||ge!==Ke)&&(n.stencilFunc(Ne,ve,Ke),re=Ne,le=ve,ge=Ke)},setOp:function(Ne,ve,Ke){(_e!==Ne||ze!==ve||ae!==Ke)&&(n.stencilOp(Ne,ve,Ke),_e=Ne,ze=ve,ae=Ke)},setLocked:function(Ne){I=Ne},setClear:function(Ne){Ze!==Ne&&(n.clearStencil(Ne),Ze=Ne)},reset:function(){I=!1,Y=null,re=null,le=null,ge=null,_e=null,ze=null,ae=null,Ze=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},d={},u={},g=new WeakMap,p=[],v=null,f=!1,m=null,y=null,C=null,w=null,R=null,E=null,_=null,T=new qe(0,0,0),D=0,P=!1,O=null,k=null,U=null,V=null,X=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,ne=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(q)[1]),$=ne>=1):q.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),$=ne>=2);let ie=null,we={},Ae=n.getParameter(n.SCISSOR_BOX),Qe=n.getParameter(n.VIEWPORT),Q=new mt().fromArray(Ae),Me=new mt().fromArray(Qe);function Ce(I,Y,re,le){let ge=new Uint8Array(4),_e=n.createTexture();n.bindTexture(I,_e),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ze=0;ze<re;ze++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(Y,0,n.RGBA,1,1,le,0,n.RGBA,n.UNSIGNED_BYTE,ge):n.texImage2D(Y+ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ge);return _e}let Ue={};Ue[n.TEXTURE_2D]=Ce(n.TEXTURE_2D,n.TEXTURE_2D,1),Ue[n.TEXTURE_CUBE_MAP]=Ce(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[n.TEXTURE_2D_ARRAY]=Ce(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ue[n.TEXTURE_3D]=Ce(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Se(n.DEPTH_TEST),a.setFunc(Rs),Tt(!1),ci(Lu),Se(n.CULL_FACE),It(ar);function Se(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function $e(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function Bt(I,Y){return I===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===Y&&u[n.READ_FRAMEBUFFER]===Y?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Y),u[n.DRAW_FRAMEBUFFER]=Y,u[n.READ_FRAMEBUFFER]=Y,!0):u[I]===Y?!1:(n.bindFramebuffer(I,Y),u[I]=Y,!0)}function ke(I){return I===n.FRAMEBUFFER&&(I=n.DRAW_FRAMEBUFFER),u[I]||null}function dt(I,Y){let re=p,le=!1;if(I){re=g.get(Y),re===void 0&&(re=[],g.set(Y,re));let ge=I.textures;if(re.length!==ge.length||re[0]!==n.COLOR_ATTACHMENT0){for(let _e=0,ze=ge.length;_e<ze;_e++)re[_e]=n.COLOR_ATTACHMENT0+_e;re.length=ge.length,le=!0}}else re[0]!==n.BACK&&(re[0]=n.BACK,le=!0);le&&n.drawBuffers(re)}function Et(I){return v!==I?(n.useProgram(I),v=I,!0):!1}let nt={[or]:n.FUNC_ADD,[Lp]:n.FUNC_SUBTRACT,[Np]:n.FUNC_REVERSE_SUBTRACT};nt[Dp]=n.MIN,nt[Up]=n.MAX;let Qt={[Fp]:n.ZERO,[Op]:n.ONE,[kp]:n.SRC_COLOR,[Fu]:n.SRC_ALPHA,[Wp]:n.SRC_ALPHA_SATURATE,[Hp]:n.DST_COLOR,[zp]:n.DST_ALPHA,[Bp]:n.ONE_MINUS_SRC_COLOR,[Ou]:n.ONE_MINUS_SRC_ALPHA,[Gp]:n.ONE_MINUS_DST_COLOR,[Vp]:n.ONE_MINUS_DST_ALPHA,[Xp]:n.CONSTANT_COLOR,[$p]:n.ONE_MINUS_CONSTANT_COLOR,[qp]:n.CONSTANT_ALPHA,[Yp]:n.ONE_MINUS_CONSTANT_ALPHA};function It(I,Y,re,le,ge,_e,ze,ae,Ze,Ne){if(I===ar){f===!0&&($e(n.BLEND),f=!1);return}if(f===!1&&(Se(n.BLEND),f=!0),I!==Ip){if(I!==m||Ne!==P){if((y!==or||R!==or)&&(n.blendEquation(n.FUNC_ADD),y=or,R=or),Ne)switch(I){case jr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Nu:n.blendFunc(n.ONE,n.ONE);break;case Du:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Uu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Oe("WebGLState: Invalid blending: ",I);break}else switch(I){case jr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Nu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Du:Oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uu:Oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Oe("WebGLState: Invalid blending: ",I);break}C=null,w=null,E=null,_=null,T.set(0,0,0),D=0,m=I,P=Ne}return}ge=ge||Y,_e=_e||re,ze=ze||le,(Y!==y||ge!==R)&&(n.blendEquationSeparate(nt[Y],nt[ge]),y=Y,R=ge),(re!==C||le!==w||_e!==E||ze!==_)&&(n.blendFuncSeparate(Qt[re],Qt[le],Qt[_e],Qt[ze]),C=re,w=le,E=_e,_=ze),(ae.equals(T)===!1||Ze!==D)&&(n.blendColor(ae.r,ae.g,ae.b,Ze),T.copy(ae),D=Ze),m=I,P=!1}function Jn(I,Y){I.side===In?$e(n.CULL_FACE):Se(n.CULL_FACE);let re=I.side===_n;Y&&(re=!re),Tt(re),I.blending===jr&&I.transparent===!1?It(ar):It(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let le=I.stencilWrite;o.setTest(le),le&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),zn(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Se(n.SAMPLE_ALPHA_TO_COVERAGE):$e(n.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(I){O!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),O=I)}function ci(I){I!==Rp?(Se(n.CULL_FACE),I!==k&&(I===Lu?n.cullFace(n.BACK):I===Cp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):$e(n.CULL_FACE),k=I}function en(I){I!==U&&($&&n.lineWidth(I),U=I)}function zn(I,Y,re){I?(Se(n.POLYGON_OFFSET_FILL),(V!==Y||X!==re)&&(V=Y,X=re,a.getReversed()&&(Y=-Y,re=-re),n.polygonOffset(Y,re))):$e(n.POLYGON_OFFSET_FILL)}function Kn(I){I?Se(n.SCISSOR_TEST):$e(n.SCISSOR_TEST)}function jn(I){I===void 0&&(I=n.TEXTURE0+j-1),ie!==I&&(n.activeTexture(I),ie=I)}function F(I,Y,re){re===void 0&&(ie===null?re=n.TEXTURE0+j-1:re=ie);let le=we[re];le===void 0&&(le={type:void 0,texture:void 0},we[re]=le),(le.type!==I||le.texture!==Y)&&(ie!==re&&(n.activeTexture(re),ie=re),n.bindTexture(I,Y||Ue[I]),le.type=I,le.texture=Y)}function Qn(){let I=we[ie];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function At(){try{n.compressedTexImage2D(...arguments)}catch(I){Oe("WebGLState:",I)}}function Rt(){try{n.compressedTexImage3D(...arguments)}catch(I){Oe("WebGLState:",I)}}function de(){try{n.texSubImage2D(...arguments)}catch(I){Oe("WebGLState:",I)}}function Gt(){try{n.texSubImage3D(...arguments)}catch(I){Oe("WebGLState:",I)}}function Be(){try{n.compressedTexSubImage2D(...arguments)}catch(I){Oe("WebGLState:",I)}}function We(){try{n.compressedTexSubImage3D(...arguments)}catch(I){Oe("WebGLState:",I)}}function A(){try{n.texStorage2D(...arguments)}catch(I){Oe("WebGLState:",I)}}function M(){try{n.texStorage3D(...arguments)}catch(I){Oe("WebGLState:",I)}}function B(){try{n.texImage2D(...arguments)}catch(I){Oe("WebGLState:",I)}}function se(){try{n.texImage3D(...arguments)}catch(I){Oe("WebGLState:",I)}}function ee(I){return d[I]!==void 0?d[I]:n.getParameter(I)}function he(I,Y){d[I]!==Y&&(n.pixelStorei(I,Y),d[I]=Y)}function fe(I){Q.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),Q.copy(I))}function Z(I){Me.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),Me.copy(I))}function J(I,Y){let re=c.get(Y);re===void 0&&(re=new WeakMap,c.set(Y,re));let le=re.get(I);le===void 0&&(le=n.getUniformBlockIndex(Y,I.name),n.uniformBlockBinding(Y,le,le),re.set(I,le))}function ue(I,Y,re){let ge=c.get(Y).get(I);l[ge]!==re&&(n.bindBufferBase(n.UNIFORM_BUFFER,ge,re),l[ge]=re)}function Re(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},ie=null,we={},u={},l={},g=new WeakMap,p=[],v=null,f=!1,m=null,y=null,C=null,w=null,R=null,E=null,_=null,T=new qe(0,0,0),D=0,P=!1,O=null,k=null,U=null,V=null,X=null,Q.set(0,0,n.canvas.width,n.canvas.height),Me.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Se,disable:$e,bindFramebuffer:Bt,getBoundFramebuffer:ke,drawBuffers:dt,useProgram:Et,setBlending:It,setMaterial:Jn,setFlipSided:Tt,setCullFace:ci,setLineWidth:en,setPolygonOffset:zn,setScissorTest:Kn,activeTexture:jn,bindTexture:F,unbindTexture:Qn,compressedTexImage2D:At,compressedTexImage3D:Rt,texImage2D:B,texImage3D:se,pixelStorei:he,getParameter:ee,updateUBOMapping:J,uniformBlockBinding:ue,texStorage2D:A,texStorage3D:M,texSubImage2D:de,texSubImage3D:Gt,compressedTexSubImage2D:Be,compressedTexSubImage3D:We,scissor:fe,viewport:Z,reset:Re}}function ES(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xe,h=new WeakMap,d=new Set,u,g=new WeakMap,p=new Set,v=new FinalizationRegistry(A=>p.delete(A)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,M){return f?new OffscreenCanvas(A,M):$a("canvas")}function y(A,M,B){let se=1,ee=We(A);if((ee.width>B||ee.height>B)&&(se=B/Math.max(ee.width,ee.height)),se<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let he=Math.floor(se*ee.width),fe=Math.floor(se*ee.height);u===void 0&&(u=m(he,fe));let Z=M?m(he,fe):u;return Z.width=he,Z.height=fe,Z.getContext("2d").drawImage(A,0,0,he,fe),Ve("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+he+"x"+fe+")."),Z}else return"data"in A&&Ve("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),A;return A}function C(A){return A.type===Nn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function w(A){n.generateMipmap(A)}function R(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(A,M,B,se,ee,he=!1){if(A!==null){if(n[A]!==void 0)return n[A];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let fe;se&&(fe=e.get("EXT_texture_norm16"),fe||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=M;if(M===n.RED&&(B===n.FLOAT&&(Z=n.R32F),B===n.HALF_FLOAT&&(Z=n.R16F),B===n.UNSIGNED_BYTE&&(Z=n.R8),B===n.UNSIGNED_SHORT&&fe&&(Z=fe.R16_EXT),B===n.SHORT&&fe&&(Z=fe.R16_SNORM_EXT)),M===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.R8UI),B===n.UNSIGNED_SHORT&&(Z=n.R16UI),B===n.UNSIGNED_INT&&(Z=n.R32UI),B===n.BYTE&&(Z=n.R8I),B===n.SHORT&&(Z=n.R16I),B===n.INT&&(Z=n.R32I)),M===n.RG&&(B===n.FLOAT&&(Z=n.RG32F),B===n.HALF_FLOAT&&(Z=n.RG16F),B===n.UNSIGNED_BYTE&&(Z=n.RG8),B===n.UNSIGNED_SHORT&&fe&&(Z=fe.RG16_EXT),B===n.SHORT&&fe&&(Z=fe.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.RG8UI),B===n.UNSIGNED_SHORT&&(Z=n.RG16UI),B===n.UNSIGNED_INT&&(Z=n.RG32UI),B===n.BYTE&&(Z=n.RG8I),B===n.SHORT&&(Z=n.RG16I),B===n.INT&&(Z=n.RG32I)),M===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),B===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),B===n.UNSIGNED_INT&&(Z=n.RGB32UI),B===n.BYTE&&(Z=n.RGB8I),B===n.SHORT&&(Z=n.RGB16I),B===n.INT&&(Z=n.RGB32I)),M===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),B===n.UNSIGNED_INT&&(Z=n.RGBA32UI),B===n.BYTE&&(Z=n.RGBA8I),B===n.SHORT&&(Z=n.RGBA16I),B===n.INT&&(Z=n.RGBA32I)),M===n.RGB&&(B===n.UNSIGNED_SHORT&&fe&&(Z=fe.RGB16_EXT),B===n.SHORT&&fe&&(Z=fe.RGB16_SNORM_EXT),B===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),M===n.RGBA){let J=he?Xa:st.getTransfer(ee);B===n.FLOAT&&(Z=n.RGBA32F),B===n.HALF_FLOAT&&(Z=n.RGBA16F),B===n.UNSIGNED_BYTE&&(Z=J===ut?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT&&fe&&(Z=fe.RGBA16_EXT),B===n.SHORT&&fe&&(Z=fe.RGBA16_SNORM_EXT),B===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function _(A,M){let B;return A?M===null||M===vi||M===lr?B=n.DEPTH24_STENCIL8:M===Nn?B=n.DEPTH32F_STENCIL8:M===Qr&&(B=n.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===vi||M===lr?B=n.DEPTH_COMPONENT24:M===Nn?B=n.DEPTH_COMPONENT32F:M===Qr&&(B=n.DEPTH_COMPONENT16),B}function T(A,M){return C(A)===!0||A.isFramebufferTexture&&A.minFilter!==Pt&&A.minFilter!==tn?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function D(A){let M=new WeakRef(A);i.get(A).__ref=M,p.add(M),v.register(A,M,M)}function P(A){let M=i.get(A).__ref;M!==void 0&&(p.delete(M),v.unregister(M))}function O(A){U(A.target)}function k(A){V(A.target)}function U(A){A.removeEventListener("dispose",O),P(A),j(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&d.delete(A)}function V(A){A.removeEventListener("dispose",k),P(A),ne(A)}function X(){for(let A of p){let M=A.deref();M!==void 0&&(M.isRenderTarget===!0?V(M):U(M))}p.clear(),d.clear()}function j(A){let M=i.get(A);if(M.__webglInit===void 0)return;let B=A.source,se=g.get(B);if(se){let ee=se[M.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&$(A),Object.keys(se).length===0&&g.delete(B)}i.remove(A)}function $(A){let M=i.get(A);n.deleteTexture(M.__webglTexture);let B=A.source,se=g.get(B);delete se[M.__cacheKey],a.memory.textures--}function ne(A){let M=i.get(A);M.__depthDisposeCallback&&M.__depthDisposeCallback();let B=A.depthTexture;if(B&&B.renderTarget===A&&U(B),A.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(M.__webglFramebuffer[ee]))for(let he=0;he<M.__webglFramebuffer[ee].length;he++)n.deleteFramebuffer(M.__webglFramebuffer[ee][he]);else n.deleteFramebuffer(M.__webglFramebuffer[ee]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[ee])}else{if(Array.isArray(M.__webglFramebuffer))for(let ee=0;ee<M.__webglFramebuffer.length;ee++)n.deleteFramebuffer(M.__webglFramebuffer[ee]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ee=0;ee<M.__webglColorRenderbuffer.length;ee++)M.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[ee]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let se=A.textures;for(let ee=0,he=se.length;ee<he;ee++){let fe=i.get(se[ee]);fe.__webglTexture&&(n.deleteTexture(fe.__webglTexture),a.memory.textures--),i.remove(se[ee])}i.remove(A)}let q=0;function ie(){q=0}function we(){return q}function Ae(A){q=A}function Qe(){let A=q;return A>=s.maxTextures&&Ve("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,A}function Q(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function Me(A,M){let B=i.get(A);if(A.isVideoTexture&&Gt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&B.__version!==A.version){let se=A.image;if(se===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{It(B,A,M);return}}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+M)}function Ce(A,M){let B=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){It(B,A,M);return}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+M)}function Ue(A,M){let B=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){It(B,A,M);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+M)}function Se(A,M){let B=i.get(A);if(A.version>0&&B.__version!==A.version){Jn(B,A,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+M)}let $e={[kr]:n.REPEAT,[Ui]:n.CLAMP_TO_EDGE,[kl]:n.MIRRORED_REPEAT},Bt={[Pt]:n.NEAREST,[oc]:n.NEAREST_MIPMAP_NEAREST,[$u]:n.NEAREST_MIPMAP_LINEAR,[tn]:n.LINEAR,[Kp]:n.LINEAR_MIPMAP_NEAREST,[hs]:n.LINEAR_MIPMAP_LINEAR},ke={[tm]:n.NEVER,[nd]:n.ALWAYS,[nm]:n.LESS,[ed]:n.LEQUAL,[im]:n.EQUAL,[td]:n.GEQUAL,[sm]:n.GREATER,[rm]:n.NOTEQUAL};function dt(A,M){let B=M.magFilter,se=M.minFilter;if(M.type===Nn&&M.format!==Oi&&M.format!==Vi&&e.has("OES_texture_float_linear")===!1&&((B!==Pt||se!==Pt&&se!==oc)&&Fi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=Pt,se=se!==Pt&&se!==tn&&M.mipmaps.length>0?oc:Pt),n.texParameteri(A,n.TEXTURE_WRAP_S,$e[M.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,$e[M.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,$e[M.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,Bt[B]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,Bt[se]),M.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,ke[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Pt||M.minFilter!==$u&&M.minFilter!==hs||M.type===Nn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Et(A,M){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",O),D(M));let se=M.source,ee=g.get(se);ee===void 0&&(ee={},g.set(se,ee));let he=Q(M);if(he!==A.__cacheKey){ee[he]===void 0&&(ee[he]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,B=!0),ee[he].usedTimes++;let fe=ee[A.__cacheKey];fe!==void 0&&(ee[A.__cacheKey].usedTimes--,fe.usedTimes===0&&$(M)),A.__cacheKey=he,A.__webglTexture=ee[he].texture}return B}function nt(A,M,B){return Math.floor(Math.floor(A/B)/M)}function Qt(A,M,B,se){let he=A.updateRanges;if(he.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,B,se,M.data);else{he.sort((Re,I)=>Re.start-I.start);let fe=0;for(let Re=1;Re<he.length;Re++){let I=he[fe],Y=he[Re],re=I.start+I.count,le=nt(Y.start,M.width,4),ge=nt(I.start,M.width,4);Y.start<=re+1&&le===ge&&nt(Y.start+Y.count-1,M.width,4)===le?I.count=Math.max(I.count,Y.start+Y.count-I.start):(++fe,he[fe]=Y)}he.length=fe+1;let Z=t.getParameter(n.UNPACK_ROW_LENGTH),J=t.getParameter(n.UNPACK_SKIP_PIXELS),ue=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let Re=0,I=he.length;Re<I;Re++){let Y=he[Re],re=Math.floor(Y.start/4),le=Math.ceil(Y.count/4),ge=re%M.width,_e=Math.floor(re/M.width),ze=le,ae=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(n.UNPACK_SKIP_ROWS,_e),t.texSubImage2D(n.TEXTURE_2D,0,ge,_e,ze,ae,B,se,M.data)}A.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Z),t.pixelStorei(n.UNPACK_SKIP_PIXELS,J),t.pixelStorei(n.UNPACK_SKIP_ROWS,ue)}}function It(A,M,B){let se=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(se=n.TEXTURE_3D);let ee=Et(A,M),he=M.source;t.bindTexture(se,A.__webglTexture,n.TEXTURE0+B);let fe=i.get(he);if(he.version!==fe.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+B),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ae=st.getPrimaries(st.workingColorSpace),Ze=M.colorSpace===Si?null:st.getPrimaries(M.colorSpace),Ne=M.colorSpace===Si||ae===Ze?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let J=y(M.image,!1,s.maxTextureSize);J=Be(M,J);let ue=r.convert(M.format,M.colorSpace),Re=r.convert(M.type),I=E(M.internalFormat,ue,Re,M.normalized,M.colorSpace,M.isVideoTexture);dt(se,M);let Y,re=M.mipmaps,le=M.isVideoTexture!==!0,ge=fe.__version===void 0||ee===!0,_e=he.dataReady,ze=T(M,J);if(M.isDepthTexture)I=_(M.format===Vi,M.type),ge&&(le?t.texStorage2D(n.TEXTURE_2D,1,I,J.width,J.height):t.texImage2D(n.TEXTURE_2D,0,I,J.width,J.height,0,ue,Re,null));else if(M.isDataTexture)if(re.length>0){le&&ge&&t.texStorage2D(n.TEXTURE_2D,ze,I,re[0].width,re[0].height);for(let ae=0,Ze=re.length;ae<Ze;ae++)Y=re[ae],le?_e&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,Y.width,Y.height,ue,Re,Y.data):t.texImage2D(n.TEXTURE_2D,ae,I,Y.width,Y.height,0,ue,Re,Y.data);M.generateMipmaps=!1}else le?(ge&&t.texStorage2D(n.TEXTURE_2D,ze,I,J.width,J.height),_e&&Qt(M,J,ue,Re)):t.texImage2D(n.TEXTURE_2D,0,I,J.width,J.height,0,ue,Re,J.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){le&&ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ze,I,re[0].width,re[0].height,J.depth);for(let ae=0,Ze=re.length;ae<Ze;ae++)if(Y=re[ae],M.format!==Mi)if(ue!==null)if(le){if(_e)if(M.layerUpdates.size>0){let Ne=ud(Y.width,Y.height,M.format,M.type);for(let ve of M.layerUpdates){let Ke=Y.data.subarray(ve*Ne/Y.data.BYTES_PER_ELEMENT,(ve+1)*Ne/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,ve,Y.width,Y.height,1,ue,Ke)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,Y.width,Y.height,J.depth,ue,Y.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,I,Y.width,Y.height,J.depth,0,Y.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?_e&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,Y.width,Y.height,J.depth,ue,Re,Y.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,I,Y.width,Y.height,J.depth,0,ue,Re,Y.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{le&&ge&&t.texStorage2D(n.TEXTURE_2D,ze,I,re[0].width,re[0].height);for(let ae=0,Ze=re.length;ae<Ze;ae++)Y=re[ae],M.format!==Mi?ue!==null?le?_e&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,Y.width,Y.height,ue,Y.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,I,Y.width,Y.height,0,Y.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?_e&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,Y.width,Y.height,ue,Re,Y.data):t.texImage2D(n.TEXTURE_2D,ae,I,Y.width,Y.height,0,ue,Re,Y.data)}else if(M.isDataArrayTexture)if(le){if(ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ze,I,J.width,J.height,J.depth),_e)if(M.layerUpdates.size>0){let ae=ud(J.width,J.height,M.format,M.type);for(let Ze of M.layerUpdates){let Ne=J.data.subarray(Ze*ae/J.data.BYTES_PER_ELEMENT,(Ze+1)*ae/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ze,J.width,J.height,1,ue,Re,Ne)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ue,Re,J.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,I,J.width,J.height,J.depth,0,ue,Re,J.data);else if(M.isData3DTexture)le?(ge&&t.texStorage3D(n.TEXTURE_3D,ze,I,J.width,J.height,J.depth),_e&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ue,Re,J.data)):t.texImage3D(n.TEXTURE_3D,0,I,J.width,J.height,J.depth,0,ue,Re,J.data);else if(M.isFramebufferTexture){if(ge)if(le)t.texStorage2D(n.TEXTURE_2D,ze,I,J.width,J.height);else{let ae=J.width,Ze=J.height;for(let Ne=0;Ne<ze;Ne++)t.texImage2D(n.TEXTURE_2D,Ne,I,ae,Ze,0,ue,Re,null),ae>>=1,Ze>>=1}}else if(M.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ae=n.canvas;if(ae.getAttribute("content")!=="drawable"&&ae.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==ae){ae.appendChild(J),d.add(M),ae.onpaint=Ke=>{let zt=Ke.changedElements;for(let hi of d)zt.includes(hi.image)&&(hi.needsUpdate=!0)},ae.requestPaint();return}let Ze;try{Ze=ae.getElementImageDefaultSize(J)}catch(Ke){if(Ke.name!=="InvalidStateError")throw Ke;ae.requestPaint();return}let Ne=Math.ceil(Ze.width),ve=Math.ceil(Ze.height);if(Ne===0||ve===0)return;(ge||A.__width!==Ne||A.__height!==ve)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ne,ve,0,n.RGBA,n.UNSIGNED_BYTE,null),A.__width=Ne,A.__height=ve),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,J,{width:Ne,height:ve}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(re.length>0){if(le&&ge){let ae=We(re[0]);t.texStorage2D(n.TEXTURE_2D,ze,I,ae.width,ae.height)}for(let ae=0,Ze=re.length;ae<Ze;ae++)Y=re[ae],le?_e&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,ue,Re,Y):t.texImage2D(n.TEXTURE_2D,ae,I,ue,Re,Y);M.generateMipmaps=!1}else if(le){if(ge){let ae=We(J);t.texStorage2D(n.TEXTURE_2D,ze,I,ae.width,ae.height)}_e&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,Re,J)}else t.texImage2D(n.TEXTURE_2D,0,I,ue,Re,J);C(M)&&M.mipmapsAutoUpdate===!0&&w(se),fe.__version=he.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Jn(A,M,B){if(M.image.length!==6)return;let se=Et(A,M),ee=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+B);let he=i.get(ee);if(ee.version!==he.__version||se===!0){t.activeTexture(n.TEXTURE0+B);let fe=st.getPrimaries(st.workingColorSpace),Z=M.colorSpace===Si?null:st.getPrimaries(M.colorSpace),J=M.colorSpace===Si||fe===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ue=M.isCompressedTexture||M.image[0].isCompressedTexture,Re=M.image[0]&&M.image[0].isDataTexture,I=[];for(let ve=0;ve<6;ve++)!ue&&!Re?I[ve]=y(M.image[ve],!0,s.maxCubemapSize):I[ve]=Re?M.image[ve].image:M.image[ve],I[ve]=Be(M,I[ve]);let Y=I[0],re=r.convert(M.format,M.colorSpace),le=r.convert(M.type),ge=E(M.internalFormat,re,le,M.normalized,M.colorSpace),_e=M.isVideoTexture!==!0,ze=he.__version===void 0||se===!0,ae=ee.dataReady,Ze=T(M,Y);dt(n.TEXTURE_CUBE_MAP,M);let Ne;if(M.isDepthTexture){if(ge=_(M.format===Vi,M.type),ze)if(_e)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ge,Y.width,Y.height);else for(let ve=0;ve<6;ve++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ge,Y.width,Y.height,0,re,le,null)}else if(ue){_e&&ze&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ze,ge,Y.width,Y.height);for(let ve=0;ve<6;ve++){Ne=I[ve].mipmaps;for(let Ke=0;Ke<Ne.length;Ke++){let zt=Ne[Ke];M.format!==Mi?re!==null?_e?ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ke,0,0,zt.width,zt.height,re,zt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ke,ge,zt.width,zt.height,0,zt.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ke,0,0,zt.width,zt.height,re,le,zt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ke,ge,zt.width,zt.height,0,re,le,zt.data)}}}else{if(Ne=M.mipmaps,_e&&ze){Ne.length>0&&Ze++;let ve=We(I[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ze,ge,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(Re){_e?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,I[ve].width,I[ve].height,re,le,I[ve].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ge,I[ve].width,I[ve].height,0,re,le,I[ve].data);for(let Ke=0;Ke<Ne.length;Ke++){let hi=Ne[Ke].image[ve].image;_e?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ke+1,0,0,hi.width,hi.height,re,le,hi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ke+1,ge,hi.width,hi.height,0,re,le,hi.data)}}else{_e?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,re,le,I[ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ge,re,le,I[ve]);for(let Ke=0;Ke<Ne.length;Ke++){let zt=Ne[Ke];_e?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ke+1,0,0,re,le,zt.image[ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ke+1,ge,re,le,zt.image[ve])}}}C(M)&&M.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),he.__version=ee.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Tt(A,M,B,se,ee,he){let fe=r.convert(B.format,B.colorSpace),Z=r.convert(B.type),J=E(B.internalFormat,fe,Z,B.normalized,B.colorSpace),ue=i.get(M),Re=i.get(B);if(Re.__renderTarget=M,!ue.__hasExternalTextures){let I=Math.max(1,M.width>>he),Y=Math.max(1,M.height>>he);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,he,J,I,Y,M.depth,0,fe,Z,null):t.texImage2D(ee,he,J,I,Y,0,fe,Z,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),de(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,ee,Re.__webglTexture,0,Rt(M)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,ee,Re.__webglTexture,he),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ci(A,M,B){if(n.bindRenderbuffer(n.RENDERBUFFER,A),M.depthBuffer){let se=M.depthTexture,ee=se&&se.isDepthTexture?se.type:null,he=_(M.stencilBuffer,ee),fe=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;de(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Rt(M),he,M.width,M.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,Rt(M),he,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,he,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,A)}else{let se=M.textures;for(let ee=0;ee<se.length;ee++){let he=se[ee],fe=r.convert(he.format,he.colorSpace),Z=r.convert(he.type),J=E(he.internalFormat,fe,Z,he.normalized,he.colorSpace);de(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Rt(M),J,M.width,M.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,Rt(M),J,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,J,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function en(A,M,B){let se=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=i.get(M.depthTexture);ee.__renderTarget=M;let he=se?M.depthTexture.image[0]:M.depthTexture.image;(!ee.__webglTexture||he.width!==M.width||he.height!==M.height)&&(he.width=M.width,he.height=M.height,M.depthTexture.needsUpdate=!0),se?Se(M.depthTexture,0):Me(M.depthTexture,0);let fe=ee.__webglTexture,Z=Rt(M),J=se?n.TEXTURE_CUBE_MAP_POSITIVE_X+B:n.TEXTURE_2D,ue=M.depthTexture.format===Vi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===Oi)de(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,J,fe,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,ue,J,fe,0);else if(M.depthTexture.format===Vi)de(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,J,fe,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,ue,J,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function zn(A){let M=i.get(A),B=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let se=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),se){let ee=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,se.removeEventListener("dispose",ee)};se.addEventListener("dispose",ee),M.__depthDisposeCallback=ee}M.__boundDepthTexture=se}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(B)for(let se=0;se<6;se++)en(M.__webglFramebuffer[se],A,se);else A.texture.mipmaps.length>0?en(M.__webglFramebuffer[0],A,0):en(M.__webglFramebuffer,A,0);else if(B){M.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[se]),M.__webglDepthbuffer[se]===void 0)M.__webglDepthbuffer[se]=n.createRenderbuffer(),ci(M.__webglDepthbuffer[se],A,!1);else{let ee=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=M.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,he)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),ci(M.__webglDepthbuffer,A,!1);else{let ee=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,he)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Kn(A,M,B){let se=i.get(A);M!==void 0&&Tt(se.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&zn(A)}function jn(A){let M=A.texture,B=i.get(A),se=i.get(M);A.addEventListener("dispose",k),D(A);let ee=A.textures,he=A.isWebGLCubeRenderTarget===!0,fe=ee.length>1;if(fe||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=M.version,a.memory.textures++),he){B.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(M.mipmaps.length>0){B.__webglFramebuffer[Z]=[];for(let J=0;J<M.mipmaps.length;J++)B.__webglFramebuffer[Z][J]=n.createFramebuffer()}else B.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(M.mipmaps.length>0){B.__webglFramebuffer=[];for(let Z=0;Z<M.mipmaps.length;Z++)B.__webglFramebuffer[Z]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(fe)for(let Z=0,J=ee.length;Z<J;Z++){let ue=i.get(ee[Z]);ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&de(A)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Z=0;Z<ee.length;Z++){let J=ee[Z];B.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[Z]);let ue=r.convert(J.format,J.colorSpace),Re=r.convert(J.type),I=E(J.internalFormat,ue,Re,J.normalized,J.colorSpace,A.isXRRenderTarget===!0),Y=Rt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Y,I,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,B.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),ci(B.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(he){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),dt(n.TEXTURE_CUBE_MAP,M);for(let Z=0;Z<6;Z++)if(M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)Tt(B.__webglFramebuffer[Z][J],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else Tt(B.__webglFramebuffer[Z],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);C(M)?w(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let Z=0,J=ee.length;Z<J;Z++){let ue=ee[Z],Re=i.get(ue),I=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(I=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(I,Re.__webglTexture),dt(I,ue),Tt(B.__webglFramebuffer,A,ue,n.COLOR_ATTACHMENT0+Z,I,0),C(ue)&&w(I)}t.unbindTexture()}else{let Z=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Z=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Z,se.__webglTexture),dt(Z,M),M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)Tt(B.__webglFramebuffer[J],A,M,n.COLOR_ATTACHMENT0,Z,J);else Tt(B.__webglFramebuffer,A,M,n.COLOR_ATTACHMENT0,Z,0);C(M)?w(Z):M.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&zn(A)}function F(A){let M=A.textures;for(let B=0,se=M.length;B<se;B++){let ee=M[B];if(C(ee)&&ee.mipmapsAutoUpdate===!0){let he=R(A),fe=i.get(ee).__webglTexture;t.bindTexture(he,fe),w(he),t.unbindTexture()}}}let Qn=[];function At(A){if(A.samples>0){if(de(A)===!1){let M=A.textures,B=A.width,se=A.height,ee=n.COLOR_BUFFER_BIT,he=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=i.get(A),Z=M.length>1;if(Z)for(let ue=0;ue<M.length;ue++)t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let ue=0;ue<M.length;ue++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,fe.__webglColorRenderbuffer[ue]);let Re=i.get(M[ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Re,0)}n.blitFramebuffer(0,0,B,se,0,0,B,se,ee,n.NEAREST),l===!0&&(Qn.length=0,Qn.push(n.COLOR_ATTACHMENT0+ue),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Qn.push(he),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Qn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let ue=0;ue<M.length;ue++){t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,fe.__webglColorRenderbuffer[ue]);let Re=i.get(M[ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,Re,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let M=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Rt(A){return Math.min(s.maxSamples,A.samples)}function de(A){let M=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Gt(A){let M=a.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function Be(A,M){let B=A.colorSpace,se=A.format,ee=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==gi&&B!==Si&&(st.getTransfer(B)===ut?(se!==Mi||ee!==Ln)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Oe("WebGLTextures: Unsupported texture color space:",B)),M}function We(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Qe,this.resetTextureUnits=ie,this.getTextureUnits=we,this.setTextureUnits=Ae,this.setTexture2D=Me,this.setTexture2DArray=Ce,this.setTexture3D=Ue,this.setTextureCube=Se,this.rebindTextures=Kn,this.setupRenderTarget=jn,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=zn,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=de,this.dispose=X}function TS(n,e){function t(i,s=Si){let r,a=st.getTransfer(s);if(i===Ln)return n.UNSIGNED_BYTE;if(i===cc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===hc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Zu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ju)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===qu)return n.BYTE;if(i===Yu)return n.SHORT;if(i===Qr)return n.UNSIGNED_SHORT;if(i===lc)return n.INT;if(i===vi)return n.UNSIGNED_INT;if(i===Nn)return n.FLOAT;if(i===yi)return n.HALF_FLOAT;if(i===Ku)return n.ALPHA;if(i===ju)return n.RGB;if(i===Mi)return n.RGBA;if(i===Oi)return n.DEPTH_COMPONENT;if(i===Vi)return n.DEPTH_STENCIL;if(i===Qu)return n.RED;if(i===uc)return n.RED_INTEGER;if(i===Ds)return n.RG;if(i===dc)return n.RG_INTEGER;if(i===fc)return n.RGBA_INTEGER;if(i===ho||i===uo||i===fo||i===po)if(a===ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ho)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ho)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===pc||i===mc||i===gc||i===xc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===pc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===gc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===xc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===_c||i===vc||i===yc||i===Mc||i===Sc||i===mo||i===bc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===_c||i===vc)return a===ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===yc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Mc)return r.COMPRESSED_R11_EAC;if(i===Sc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===mo)return r.COMPRESSED_RG11_EAC;if(i===bc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===wc||i===Ec||i===Tc||i===Ac||i===Rc||i===Cc||i===Pc||i===Ic||i===Lc||i===Nc||i===Dc||i===Uc||i===Fc||i===Oc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===wc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ec)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Tc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ac)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Rc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Cc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Pc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ic)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Lc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Nc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Dc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Uc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Fc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Oc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===kc||i===Bc||i===zc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===kc)return a===ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Bc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===zc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vc||i===Hc||i===go||i===Gc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Vc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===go)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Gc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===lr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function PS(n,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function i(f,m){m.color.getRGB(f.fogColor.value,ld(n)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,y,C,w){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),d(f,m)):m.isMeshPhongMaterial?(r(f,m),h(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),u(f,m),m.isMeshPhysicalMaterial&&g(f,m,w)):m.isMeshMatcapMaterial?(r(f,m),p(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),v(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,y,C):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===_n&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===_n&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let y=e.get(m),C=y.envMap,w=y.envMapRotation;C&&(f.envMap.value=C,f.envMapRotation.value.setFromMatrix4(CS.makeRotationFromEuler(w)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(qm),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,y,C){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*y,f.scale.value=C*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function d(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function u(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function g(f,m,y){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===_n&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=y.texture,f.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function p(f,m){m.matcap&&(f.matcap.value=m.matcap)}function v(f,m){let y=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(y.matrixWorld),f.nearDistance.value=y.shadow.camera.near,f.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function IS(n,e,t,i){let s={},r={};function a(y,C){let w=C.program;i.uniformBlockBinding(y,w,s[y.id])}function o(y,C){let w=s[y.id];w===void 0&&(p(y),w=l(y),s[y.id]=w,y.addEventListener("dispose",f));let R=C.program;i.updateUBOMapping(y,R);let E=e.render.frame;r[y.id]!==E&&(c(y),r[y.id]=E)}function l(y){let C=n.createBuffer(),w=y.__size,R=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,C),n.bufferData(n.UNIFORM_BUFFER,w,R),n.bindBuffer(n.UNIFORM_BUFFER,null),C}function c(y){let C=s[y.id],w=y.uniforms,R=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,C);for(let E=0,_=w.length;E<_;E++){let T=w[E];if(Array.isArray(T))for(let D=0,P=T.length;D<P;D++)h(T[D],E,D,R);else h(T,E,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,C,w,R){if(u(y,C,w,R)===!0){let E=y.__offset,_=y.value;if(Array.isArray(_)){let T=0;for(let D=0;D<_.length;D++){let P=_[D],O=v(P,!0);d(P,y.__data,T),T+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,y.__data)}}function d(y,C,w){typeof y=="number"||typeof y=="boolean"?C[w]=y:y.isMatrix3?(C[w]=y.elements[0],C[w+1]=y.elements[1],C[w+2]=y.elements[2],C[w+3]=0,C[w+4]=y.elements[3],C[w+5]=y.elements[4],C[w+6]=y.elements[5],C[w+7]=0,C[w+8]=y.elements[6],C[w+9]=y.elements[7],C[w+10]=y.elements[8],C[w+11]=0):ArrayBuffer.isView(y)?C.set(y.subarray(0,C.length-w),w):y.toArray(C,w)}function u(y,C,w,R){let E=y.value,_=C+"_"+w;if(Array.isArray(E)){R[_]===void 0&&(R[_]=[]);let T=R[_],D=!1;for(let P=0;P<E.length;P++)g(E[P],T,P)===!0&&(D=!0);return D}return g(E,R,_)}function g(y,C,w){if(C[w]===void 0)return typeof y=="number"||typeof y=="boolean"?C[w]=y:ArrayBuffer.isView(y)?C[w]=y.slice():C[w]=y.clone(),!0;{let R=C[w];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return C[w]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function p(y){let C=y.uniforms,w=0,R=16;for(let _=0,T=C.length;_<T;_++){let D=Array.isArray(C[_])?C[_]:[C[_]];for(let P=0,O=D.length;P<O;P++){let k=D[P],U=Array.isArray(k.value)?k.value:[k.value],V=Array.isArray(C[_])||Array.isArray(k.value),X=w;for(let $=0,ne=U.length;$<ne;$++){let q=U[$],ie=v(q,V),we=w%R,Ae=we%ie.boundary,Qe=we+Ae;w+=Ae,Qe!==0&&R-Qe<ie.storage&&(w+=R-Qe),$===0&&(X=w),w+=ie.storage}let j=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new j((w-X)/Float32Array.BYTES_PER_ELEMENT),k.__offset=X}}let E=w%R;return E>0&&(w+=R-E),y.__size=w,y.__cache={},this}function v(y,C){let w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=16,w.storage=48):y.isMatrix4?(w.boundary=16,w.storage=64):y.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(w.boundary=16,w.storage=y.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",y),C===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function f(y){let C=y.target;C.removeEventListener("dispose",f),n.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function m(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}function NS(){return Hi===null&&(Hi=new qr(LS,16,16,Ds,yi),Hi.name="DFG_LUT",Hi.minFilter=tn,Hi.magFilter=tn,Hi.wrapS=Ui,Hi.wrapT=Ui,Hi.generateMipmaps=!1,Hi.needsUpdate=!0),Hi}var qx,Yx,Zx,Jx,Kx,jx,Qx,e_,t_,n_,i_,s_,r_,a_,o_,l_,c_,h_,u_,d_,f_,p_,m_,g_,x_,__,v_,y_,M_,S_,b_,w_,E_,T_,A_,R_,C_,P_,I_,L_,N_,D_,U_,F_,O_,k_,B_,z_,V_,H_,G_,W_,X_,$_,q_,Y_,Z_,J_,K_,j_,Q_,ev,tv,nv,iv,sv,rv,av,ov,lv,cv,hv,uv,dv,fv,pv,mv,gv,xv,_v,vv,yv,Mv,Sv,bv,wv,Ev,Tv,Av,Rv,Cv,Pv,Iv,Lv,Nv,Dv,Uv,Fv,Ov,kv,Bv,zv,Vv,Hv,Gv,Wv,Xv,$v,qv,Yv,Zv,Jv,Kv,jv,Qv,ey,ty,ny,iy,sy,ry,ay,oy,ly,cy,hy,uy,dy,fy,py,my,gy,xy,_y,vy,yy,My,Sy,by,wy,Ey,Ye,Mo,qc,Ty,_m,Ay,md,ye,Gi,Xc,Cy,km,vm,Uy,Fy,Bm,zm,Oy,ky,By,Zc,Jy,Vm,Hm,Gm,Wm,Xm,$m,ym,Mm,Sm,bm,wm,gd,xd,_d,fd,ta,BM,zM,Am,WM,$c,JM,jM,eS,nS,sS,oS,yd,Md,mS,vS,yS,MS,SS,Fm,vo,pd,AS,RS,Sd,bd,CS,qm,LS,Hi,Jc,vn=Nt(()=>{dd();dd();qx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yx=`#ifdef USE_ALPHAHASH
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
#endif`,Zx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qx=`#ifdef USE_AOMAP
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
#endif`,e_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,t_=`#ifdef USE_BATCHING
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
#endif`,n_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,i_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,s_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,r_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,a_=`#ifdef USE_IRIDESCENCE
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
#endif`,o_=`#ifdef USE_BUMPMAP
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
#endif`,l_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,c_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,h_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,u_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,d_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,f_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,p_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,m_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,g_=`#define PI 3.141592653589793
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
} // validated`,x_=`vec3 transformedNormal = objectNormal;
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
#endif`,__=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,v_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,y_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,M_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,S_="gl_FragColor = linearToOutputTexel( gl_FragColor );",b_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,w_=`#ifdef USE_ENVMAP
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
#endif`,E_=`#ifdef USE_ENVMAP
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
#endif`,A_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,R_=`#ifdef USE_ENVMAP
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
#endif`,C_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,P_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,I_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,L_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,N_=`#ifdef USE_GRADIENTMAP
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
}`,D_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,U_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,F_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,O_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,k_=`#ifdef USE_ANISOTROPY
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
#endif`,B_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,z_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,V_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,H_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,G_=`PhysicalMaterial material;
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
#endif`,W_=`uniform sampler2D dfgLUT;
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
}`,X_=`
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
#endif`,$_=`#if defined( RE_IndirectDiffuse )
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
#endif`,Y_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Z_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,J_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Q_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ev=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nv=`#if defined( USE_POINTS_UV )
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
#endif`,iv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,av=`#if defined( USE_MORPHCOLORS )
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
#endif`,ov=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lv=`#ifdef USE_MORPHTARGETS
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
#endif`,cv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mv=`#ifdef USE_NORMALMAP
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
#endif`,gv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_v=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ev=`#ifdef DITHERING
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
#endif`,Av=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Iv=`float getShadowMask() {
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
}`,Lv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nv=`#ifdef USE_SKINNING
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
#endif`,Dv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Uv=`#ifdef USE_SKINNING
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
#endif`,Fv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ov=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zv=`#ifdef USE_TRANSMISSION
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
#endif`,Vv=`#ifdef USE_TRANSMISSION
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
#endif`,Hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$v=`varying vec2 vUv;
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
}`,Yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zv=`uniform float backgroundBlurriness;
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
}`,Jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jv=`#include <common>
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
}`,Qv=`#if DEPTH_PACKING == 3200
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
}`,ey=`#define DISTANCE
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
}`,ty=`#define DISTANCE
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
}`,ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sy=`uniform float scale;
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
}`,ry=`uniform vec3 diffuse;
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
}`,ay=`#include <common>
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
}`,oy=`uniform vec3 diffuse;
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
}`,ly=`#define LAMBERT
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
}`,cy=`#define LAMBERT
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
}`,hy=`#define MATCAP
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
}`,uy=`#define MATCAP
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
}`,dy=`#define NORMAL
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
}`,fy=`#define NORMAL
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
}`,py=`#define PHONG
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
}`,my=`#define PHONG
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
}`,gy=`#define STANDARD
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
}`,xy=`#define STANDARD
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
}`,_y=`#define TOON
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
}`,vy=`#define TOON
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
}`,yy=`uniform float size;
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
}`,My=`uniform vec3 diffuse;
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
}`,Sy=`#include <common>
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
}`,wy=`uniform float rotation;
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
}`,Ey=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:qx,alphahash_pars_fragment:Yx,alphamap_fragment:Zx,alphamap_pars_fragment:Jx,alphatest_fragment:Kx,alphatest_pars_fragment:jx,aomap_fragment:Qx,aomap_pars_fragment:e_,batching_pars_vertex:t_,batching_vertex:n_,begin_vertex:i_,beginnormal_vertex:s_,bsdfs:r_,iridescence_fragment:a_,bumpmap_pars_fragment:o_,clipping_planes_fragment:l_,clipping_planes_pars_fragment:c_,clipping_planes_pars_vertex:h_,clipping_planes_vertex:u_,color_fragment:d_,color_pars_fragment:f_,color_pars_vertex:p_,color_vertex:m_,common:g_,defaultnormal_vertex:x_,displacementmap_pars_vertex:__,displacementmap_vertex:v_,emissivemap_fragment:y_,emissivemap_pars_fragment:M_,colorspace_fragment:S_,colorspace_pars_fragment:b_,envmap_fragment:w_,envmap_common_pars_fragment:E_,envmap_pars_fragment:T_,envmap_pars_vertex:A_,envmap_physical_pars_fragment:k_,envmap_vertex:R_,fog_vertex:C_,fog_pars_vertex:P_,fog_fragment:I_,fog_pars_fragment:L_,gradientmap_pars_fragment:N_,lightmap_pars_fragment:D_,lights_lambert_fragment:U_,lights_lambert_pars_fragment:F_,lights_pars_begin:O_,lights_toon_fragment:B_,lights_toon_pars_fragment:z_,lights_phong_fragment:V_,lights_phong_pars_fragment:H_,lights_physical_fragment:G_,lights_physical_pars_fragment:W_,lights_fragment_begin:X_,lights_fragment_maps:$_,lights_fragment_end:q_,lightprobes_pars_fragment:Y_,logdepthbuf_fragment:Z_,logdepthbuf_pars_fragment:J_,logdepthbuf_pars_vertex:K_,logdepthbuf_vertex:j_,map_fragment:Q_,map_pars_fragment:ev,map_particle_fragment:tv,map_particle_pars_fragment:nv,metalnessmap_fragment:iv,metalnessmap_pars_fragment:sv,morphinstance_vertex:rv,morphcolor_vertex:av,morphnormal_vertex:ov,morphtarget_pars_vertex:lv,morphtarget_vertex:cv,normal_fragment_begin:hv,normal_fragment_maps:uv,normal_pars_fragment:dv,normal_pars_vertex:fv,normal_vertex:pv,normalmap_pars_fragment:mv,clearcoat_normal_fragment_begin:gv,clearcoat_normal_fragment_maps:xv,clearcoat_pars_fragment:_v,iridescence_pars_fragment:vv,opaque_fragment:yv,packing:Mv,premultiplied_alpha_fragment:Sv,project_vertex:bv,dithering_fragment:wv,dithering_pars_fragment:Ev,roughnessmap_fragment:Tv,roughnessmap_pars_fragment:Av,shadowmap_pars_fragment:Rv,shadowmap_pars_vertex:Cv,shadowmap_vertex:Pv,shadowmask_pars_fragment:Iv,skinbase_vertex:Lv,skinning_pars_vertex:Nv,skinning_vertex:Dv,skinnormal_vertex:Uv,specularmap_fragment:Fv,specularmap_pars_fragment:Ov,tonemapping_fragment:kv,tonemapping_pars_fragment:Bv,transmission_fragment:zv,transmission_pars_fragment:Vv,uv_pars_fragment:Hv,uv_pars_vertex:Gv,uv_vertex:Wv,worldpos_vertex:Xv,background_vert:$v,background_frag:qv,backgroundCube_vert:Yv,backgroundCube_frag:Zv,cube_vert:Jv,cube_frag:Kv,depth_vert:jv,depth_frag:Qv,distance_vert:ey,distance_frag:ty,equirect_vert:ny,equirect_frag:iy,linedashed_vert:sy,linedashed_frag:ry,meshbasic_vert:ay,meshbasic_frag:oy,meshlambert_vert:ly,meshlambert_frag:cy,meshmatcap_vert:hy,meshmatcap_frag:uy,meshnormal_vert:dy,meshnormal_frag:fy,meshphong_vert:py,meshphong_frag:my,meshphysical_vert:gy,meshphysical_frag:xy,meshtoon_vert:_y,meshtoon_frag:vy,points_vert:yy,points_frag:My,shadow_vert:Sy,shadow_frag:by,sprite_vert:wy,sprite_frag:Ey},Mo=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ja(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yr(5,5,5),r=new cn({name:"CubemapFromEquirect",uniforms:cr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_n,blending:ar});r.uniforms.tEquirect.value=t;let a=new Ft(s,r),o=t.minFilter;return t.minFilter===hs&&(t.minFilter=tn),new Jr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},qc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Jr(1,10,null),this._boxMesh=new Ft(new Yr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===cs||e.mapping===Ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=xm(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gm(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};Ty=256,_m=256,Ay=512,md=class{constructor(e){this._cubeMapGenerator=new qc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(_o(6/r),16),Ty),o=Math.min(2*a,_m),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Yc(a,!1,!1),i.texture.minFilter=tn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ry());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===cs||e.mapping===Ns?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(_o(s),_m),Ay);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Yc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};ye={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},Gi={basic:{uniforms:hn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:hn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:hn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:hn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:hn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new qe(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:hn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:hn([ye.points,ye.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:hn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:hn([ye.common,ye.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:hn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:hn([ye.sprite,ye.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distance:{uniforms:hn([ye.common,ye.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distance_vert,fragmentShader:Ye.distance_frag},shadow:{uniforms:hn([ye.lights,ye.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Gi.physical={uniforms:hn([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};Xc={r:0,b:0,g:0},Cy=new ft,km=new Ge;km.set(-1,0,0,0,1,0,0,0,1);vm=256,Uy=3,Fy=20,Bm=256,zm=16,Oy=3,ky=new N,By=new qe,Zc=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new qc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=ky}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,g=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(By));let f=new Jr(i,s,h);return f.position.copy(o),f.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=g,l.autoClearStencil=p,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(vm,_o(e))}_fromTexture(e,t){e.mapping===cs||e.mapping===Ns?this._setSize(e.image.length===0?vm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Yc(e,!1,!1),i=Math.log2(e)-Uy;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Yc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=zy(),this._integrationMaterial=Vy());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/zm);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Oy)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Bm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Hy());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};Jy={[Bu]:"LINEAR_TONE_MAPPING",[zu]:"REINHARD_TONE_MAPPING",[Vu]:"CINEON_TONE_MAPPING",[Hu]:"ACES_FILMIC_TONE_MAPPING",[Gu]:"AGX_TONE_MAPPING",[Wu]:"NEUTRAL_TONE_MAPPING",[oo]:"CUSTOM_TONE_MAPPING"};Vm=new Cn,Hm=new xi(1,1),Gm=new Qa(1),Wm=new qa,Xm=new Hl,$m=new ja,ym=[],Mm=[],Sm=new Float32Array(16),bm=new Float32Array(9),wm=new Float32Array(4);gd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=xM(t.type)}},xd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=OM(t.type)}},_d=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},fd=/(\w+)(\])?(\[|\.)?/g;ta=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);kM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};BM=37297,zM=0;Am=new Ge;WM={[Bu]:"Linear",[zu]:"Reinhard",[Vu]:"Cineon",[Hu]:"ACESFilmic",[Gu]:"AgX",[Wu]:"Neutral",[oo]:"Custom"};$c=new N;JM=/^[ \t]*#include +<([\w\d./]+)>/gm;jM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;eS={[rr]:"SHADOWMAP_TYPE_PCF",[Kr]:"SHADOWMAP_TYPE_VSM"};nS={[Ns]:"ENVMAP_MODE_REFRACTION"};sS={[ku]:"ENVMAP_BLENDING_MULTIPLY",[Zp]:"ENVMAP_BLENDING_MIX",[Jp]:"ENVMAP_BLENDING_ADD"};oS=0,yd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Md(e),t.set(e,i)),i}},Md=class{constructor(e){this.id=oS++,this.code=e,this.usedTimes=0}};mS=0;vS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yS=`uniform sampler2D shadow_pass;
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
}`,MS=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],SS=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Fm=new ft,vo=new N,pd=new N;AS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,RS=`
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

}`,Sd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new eo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new cn({vertexShader:AS,fragmentShader:RS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ft(new os(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bd=class extends ki{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,g=null,p=null,v=typeof XRWebGLBinding<"u",f=new Sd,m={},y=t.getContextAttributes(),C=null,w=null,R=[],E=[],_=new Xe,T=null,D=null,P=new pn;P.viewport=new mt;let O=new pn;O.viewport=new mt;let k=[P,O],U=new ac,V=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let Me=R[Q];return Me===void 0&&(Me=new Wr,R[Q]=Me),Me.getTargetRaySpace()},this.getControllerGrip=function(Q){let Me=R[Q];return Me===void 0&&(Me=new Wr,R[Q]=Me),Me.getGripSpace()},this.getHand=function(Q){let Me=R[Q];return Me===void 0&&(Me=new Wr,R[Q]=Me),Me.getHandSpace()};function j(Q){let Me=E.indexOf(Q.inputSource);if(Me===-1)return;let Ce=R[Me];Ce!==void 0&&(Ce.update(Q.inputSource,Q.frame,c||a),Ce.dispatchEvent({type:Q.type,data:Q.inputSource}))}function $(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",ne);for(let Q=0;Q<R.length;Q++){let Me=E[Q];Me!==null&&(E[Q]=null,R[Q].disconnect(Me))}V=null,X=null,f.reset();for(let Q in m)delete m[Q];if(e.setRenderTarget(C),g=null,u=null,d=null,s=null,w=null,Qe.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(_.width,_.height,!1),D!==null){let Q=D.camera;Q.fov=D.fov,Q.zoom=D.zoom,Q.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",$),s.addEventListener("inputsourceschange",ne),y.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,Ue=null,Se=null;y.depth&&(Se=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=y.stencil?Vi:Oi,Ue=y.stencil?lr:vi);let $e={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer($e),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new gn(u.textureWidth,u.textureHeight,{format:Mi,type:Ln,depthTexture:new xi(u.textureWidth,u.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ce={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,Ce),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),w=new gn(g.framebufferWidth,g.framebufferHeight,{format:Mi,type:Ln,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Qe.setContext(s),Qe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function ne(Q){for(let Me=0;Me<Q.removed.length;Me++){let Ce=Q.removed[Me],Ue=E.indexOf(Ce);Ue>=0&&(E[Ue]=null,R[Ue].disconnect(Ce))}for(let Me=0;Me<Q.added.length;Me++){let Ce=Q.added[Me],Ue=E.indexOf(Ce);if(Ue===-1){for(let $e=0;$e<R.length;$e++)if($e>=E.length){E.push(Ce),Ue=$e;break}else if(E[$e]===null){E[$e]=Ce,Ue=$e;break}if(Ue===-1)break}let Se=R[Ue];Se&&Se.connect(Ce)}}function q(Q,Me){Me===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(Me.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let Me=Q.near,Ce=Q.far;f.texture!==null&&(f.depthNear>0&&(Me=f.depthNear),f.depthFar>0&&(Ce=f.depthFar)),U.near=O.near=P.near=Me,U.far=O.far=P.far=Ce,(V!==U.near||X!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),V=U.near,X=U.far),U.layers.mask=Q.layers.mask|6,P.layers.mask=U.layers.mask&-5,O.layers.mask=U.layers.mask&-3;let Ue=Q.parent,Se=U.cameras;q(U,Ue);for(let $e=0;$e<Se.length;$e++)q(Se[$e],Ue);U.projectionMatrix.copy(P.projectionMatrix),U.projectionMatrixInverse.copy(P.projectionMatrixInverse),D===null&&Q.isPerspectiveCamera&&(D={camera:Q,fov:Q.fov,zoom:Q.zoom}),ie(Q,U,Ue)};function ie(Q,Me,Ce){Ce===null?Q.matrix.copy(Me.matrixWorld):(Q.matrix.copy(Ce.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(Me.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(Me.projectionMatrix),Q.projectionMatrixInverse.copy(Me.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Vr*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&g===null))return l},this.setFoveation=function(Q){l=Q,u!==null&&(u.fixedFoveation=Q),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=Q)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(U)},this.getCameraTexture=function(Q){return m[Q]};let we=null;function Ae(Q,Me){if(h=Me.getViewerPose(c||a),p=Me,h!==null){let Ce=h.views;g!==null&&(e.setRenderTargetFramebuffer(w,g.framebuffer),e.setRenderTarget(w));let Ue=!1;Ce.length!==U.cameras.length&&(U.cameras.length=0,Ue=!0);for(let ke=0;ke<Ce.length;ke++){let dt=Ce[ke],Et=null;if(g!==null)Et=g.getViewport(dt);else{let Qt=d.getViewSubImage(u,dt);Et=Qt.viewport,ke===0&&(e.setRenderTargetTextures(w,Qt.colorTexture,Qt.depthStencilTexture),e.setRenderTarget(w))}let nt=k[ke];nt===void 0&&(nt=new pn,nt.layers.enable(ke),nt.viewport=new mt,k[ke]=nt),nt.matrix.fromArray(dt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(dt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Et.x,Et.y,Et.width,Et.height),ke===0&&(U.matrix.copy(nt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ue===!0&&U.cameras.push(nt)}let Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=i.getBinding();let ke=d.getDepthInformation(Ce[0]);ke&&ke.isValid&&ke.texture&&f.init(ke,s.renderState)}if(Se&&Se.includes("camera-access")&&v){e.state.unbindTexture(),d=i.getBinding();for(let ke=0;ke<Ce.length;ke++){let dt=Ce[ke].camera;if(dt){let Et=m[dt];Et||(Et=new eo,m[dt]=Et);let nt=d.getCameraImage(dt);Et.sourceTexture=nt}}}}for(let Ce=0;Ce<R.length;Ce++){let Ue=E[Ce],Se=R[Ce];Ue!==null&&Se!==void 0&&Se.update(Ue,Me,c||a)}we&&we(Q,Me),Me.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Me}),p=null}let Qe=new Om;Qe.setAnimationLoop(Ae),this.setAnimationLoop=function(Q){we=Q},this.dispose=function(){}}},CS=new ft,qm=new Ge;qm.set(-1,0,0,0,1,0,0,0,1);LS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hi=null;Jc=class{constructor(e={}){let{canvas:t=om(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:g=Ln}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let v=g,f=new Set([fc,dc,uc]),m=new Set([Ln,vi,Qr,lr,cc,hc]),y=new Uint32Array(4),C=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,E=null,_=[],T=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,O=!1,k=null,U=null,V=null,X=null;this._outputColorSpace=Xt;let j=0,$=0,ne=null,q=-1,ie=null,we=new mt,Ae=new mt,Qe=null,Q=new qe(0),Me=0,Ce=t.width,Ue=t.height,Se=1,$e=null,Bt=null,ke=new mt(0,0,Ce,Ue),dt=new mt(0,0,Ce,Ue),Et=!1,nt=new Cs,Qt=new Wl,It=!1,Jn=!1,Tt=new ft,ci=new N,en=new mt,zn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Kn=!1;function jn(){return ne===null?Se:1}let F=i;function Qn(b,L){return t.getContext(b,L)}let At,Rt,de,Gt,Be,We,A,M,B,se,ee,he,fe,Z,J,ue,Re,I,Y,re,le,ge,_e;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",ve,!1),F===null){let L="webgl2";if(F=Qn(L,b),F===null)throw Qn(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ze()}catch(b){throw t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Oe("WebGLRenderer: "+b.message),b}function ze(){At=new Wy(F),At.init(),le=new TS(F,At),Rt=new Ny(F,At,e,le),de=new wS(F,At),Rt.reversedDepthBuffer&&u&&de.buffers.depth.setReversed(!0),U=F.createFramebuffer(),V=F.createFramebuffer(),X=F.createFramebuffer(),Gt=new qy(F),Be=new hS,We=new ES(F,At,de,Be,Rt,le,Gt),A=new Gy(P),M=new $x(F),ge=new Iy(F,M),B=new Xy(F,M,Gt,ge),se=new Zy(F,B,M,ge,Gt),I=new Yy(F,Rt,We),J=new Dy(Be),ee=new cS(P,A,At,Rt,ge,J),he=new PS(P,Be),fe=new dS,Z=new _S(At),Re=new Py(P,A,de,se,p,l),ue=new bS(P,se,Rt),_e=new IS(F,Gt,Rt,de),Y=new Ly(F,At,Gt),re=new $y(F,At,Gt),Gt.programs=ee.programs,P.capabilities=Rt,P.extensions=At,P.properties=Be,P.renderLists=fe,P.shadowMap=ue,P.state=de,P.info=Gt}v!==Ln&&(D=new Ky(v,t.width,t.height,o,s,r));let ae=new bd(P,F);this.xr=ae,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let b=At.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=At.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(b){b===void 0||b===Se||(Se=b,this.setSize(Ce,Ue,!1))},this.getSize=function(b){return b.set(Ce,Ue)},this.setSize=function(b,L,W=!0){if(ae.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}Ce=b,Ue=L,t.width=Math.floor(b*Se),t.height=Math.floor(L*Se),W===!0&&(t.style.width=b+"px",t.style.height=L+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,b,L)},this.getDrawingBufferSize=function(b){return b.set(Ce*Se,Ue*Se).floor()},this.setDrawingBufferSize=function(b,L,W){Ce=b,Ue=L,Se=W,t.width=Math.floor(b*W),t.height=Math.floor(L*W),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,b,L)},this.setEffects=function(b){if(v===Ln){Oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let L=0;L<b.length;L++)if(b[L].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(we)},this.getViewport=function(b){return b.copy(ke)},this.setViewport=function(b,L,W,z){b.isVector4?ke.set(b.x,b.y,b.z,b.w):ke.set(b,L,W,z),de.viewport(we.copy(ke).multiplyScalar(jn()).round())},this.getScissor=function(b){return b.copy(dt)},this.setScissor=function(b,L,W,z){b.isVector4?dt.set(b.x,b.y,b.z,b.w):dt.set(b,L,W,z),de.scissor(Ae.copy(dt).multiplyScalar(jn()).round())},this.getScissorTest=function(){return Et},this.setScissorTest=function(b){de.setScissorTest(Et=b)},this.setOpaqueSort=function(b){$e=b},this.setTransparentSort=function(b){Bt=b},this.getClearColor=function(b){return b.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(b=!0,L=!0,W=!0){let z=0;if(b){let H=!1;if(ne!==null){let pe=ne.texture.format;H=f.has(pe)}if(H){let pe=ne.texture.type,Pe=m.has(pe),me=Re.getClearColor(),be=Re.getClearAlpha(),De=me.r,He=me.g,it=me.b;Pe?(y[0]=De,y[1]=He,y[2]=it,y[3]=be,F.clearBufferuiv(F.COLOR,0,y)):(C[0]=De,C[1]=He,C[2]=it,C[3]=be,F.clearBufferiv(F.COLOR,0,C))}else z|=F.COLOR_BUFFER_BIT}L&&(z|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&F.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),k=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),D!==null&&D.dispose(),Re.dispose(),fe.dispose(),Z.dispose(),We.dispose(),Be.dispose(),A.dispose(),se.dispose(),B.dispose(),ge.dispose(),_e.dispose(),ee.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Gf),ae.removeEventListener("sessionend",Wf),Js.stop()};function Ze(b){b.preventDefault(),sd("WebGLRenderer: Context Lost."),O=!0}function Ne(){sd("WebGLRenderer: Context Restored."),O=!1;let b=Gt.autoReset,L=ue.enabled,W=ue.autoUpdate,z=ue.needsUpdate,H=ue.type;ze(),Gt.autoReset=b,ue.enabled=L,ue.autoUpdate=W,ue.needsUpdate=z,ue.type=H}function ve(b){Oe("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Ke(b){let L=b.target;L.removeEventListener("dispose",Ke),zt(L)}function zt(b){hi(b),Be.remove(b)}function hi(b){let L=Be.get(b).programs;L!==void 0&&(L.forEach(function(W){ee.releaseProgram(W)}),(b.isShaderMaterial||b.isNodeMaterial)&&ee.releaseShaderCache(b))}this.renderBufferDirect=function(b,L,W,z,H,pe){L===null&&(L=zn);let Pe=H.isMesh&&H.matrixWorld.determinantAffine()<0,me=X0(b,L,W,z,H);de.setMaterial(z,Pe);let be=W.index,De=1;if(z.wireframe===!0){if(be=B.getWireframeAttribute(W),be===void 0)return;De=2}let He=W.drawRange,it=W.attributes.position,Le=He.start*De,je=(He.start+He.count)*De;pe!==null&&(Le=Math.max(Le,pe.start*De),je=Math.min(je,(pe.start+pe.count)*De)),be!==null?(Le=Math.max(Le,0),je=Math.min(je,be.count)):it!=null&&(Le=Math.max(Le,0),je=Math.min(je,it.count));let Lt=je-Le;if(Lt<0||Lt===1/0)return;ge.setup(H,z,me,W,be);let Mt,vt=Y;if(be!==null&&(Mt=M.get(be),vt=re,vt.setIndex(Mt)),H.isMesh)z.wireframe===!0?(de.setLineWidth(z.wireframeLinewidth*jn()),vt.setMode(F.LINES)):vt.setMode(F.TRIANGLES);else if(H.isLine){let rn=z.linewidth;rn===void 0&&(rn=1),de.setLineWidth(rn*jn()),H.isLineSegments?vt.setMode(F.LINES):H.isLineLoop?vt.setMode(F.LINE_LOOP):vt.setMode(F.LINE_STRIP)}else H.isPoints?vt.setMode(F.POINTS):H.isSprite&&vt.setMode(F.TRIANGLES);if(H.isBatchedMesh)if(At.get("WEBGL_multi_draw"))vt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let rn=H._multiDrawStarts,Ie=H._multiDrawCounts,fn=H._multiDrawCount,ht=be?M.get(be).bytesPerElement:1,Ks=Be.get(z).currentProgram.getUniforms();for(let an=0;an<fn;an++)Ks.setValue(F,"_gl_DrawID",an),vt.render(rn[an]/ht,Ie[an])}else if(H.isInstancedMesh)vt.renderInstances(Le,Lt,H.count);else if(W.isInstancedBufferGeometry){let rn=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ie=Math.min(W.instanceCount,rn);vt.renderInstances(Le,Lt,Ie)}else vt.render(Le,Lt)};function Hf(b,L,W,z){k!==null&&b.isNodeMaterial&&k.setObject(z,b),It===!0&&J.setState(b,W,!1),b.transparent===!0&&b.side===In&&b.forceSinglePass===!1?(b.side=_n,b.needsUpdate=!0,Oa(b,L,z),b.side=_i,b.needsUpdate=!0,Oa(b,L,z),b.side=In):Oa(b,L,z)}this.compile=function(b,L,W=null){W===null&&(W=b),k!==null&&k.renderStart(b,L,W),E=Z.get(W),E.init(L),T.push(E),W.traverseVisible(function(H){H.isLight&&H.layers.test(L.layers)&&(E.pushLight(H),H.castShadow&&E.pushShadow(H))}),b!==W&&b.traverseVisible(function(H){H.isLight&&H.layers.test(L.layers)&&(E.pushLight(H),H.castShadow&&E.pushShadow(H))}),E.setupLights(),k!==null&&k.updateLights(E.state.lightsArray),Jn=this.localClippingEnabled,It=J.init(this.clippingPlanes,Jn),It===!0&&J.setGlobalState(this.clippingPlanes,L),k!==null&&ue.render(E.state.shadowsArray,W,L);let z=new Set;return b.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let pe=H.material;if(pe)if(Array.isArray(pe))for(let Pe=0;Pe<pe.length;Pe++){let me=pe[Pe];Hf(me,W,L,H),z.add(me)}else Hf(pe,W,L,H),z.add(pe)}),E=T.pop(),k!==null&&k.renderEnd(),z},this.compileAsync=function(b,L,W=null){let z=this.compile(b,L,W);return new Promise(H=>{function pe(){if(z.forEach(function(Pe){let be=Be.get(Pe).currentProgram;(be===void 0||be.isReady())&&z.delete(Pe)}),z.size===0){H(b);return}setTimeout(pe,10)}At.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let eu=null;function G0(b){eu&&eu(b)}function Gf(){Js.stop()}function Wf(){Js.start()}let Js=new Om;Js.setAnimationLoop(G0),typeof self<"u"&&Js.setContext(self),this.setAnimationLoop=function(b){eu=b,ae.setAnimationLoop(b),b===null?Js.stop():Js.start()},ae.addEventListener("sessionstart",Gf),ae.addEventListener("sessionend",Wf),this.render=function(b,L){if(L!==void 0&&L.isCamera!==!0){Oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;k!==null&&k.renderStart(b,L);let W=ae.enabled===!0&&ae.isPresenting===!0,z=D!==null&&(ne===null||W)&&D.begin(P,ne);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(L),L=ae.getCamera()),b.isScene===!0&&b.onBeforeRender(P,b,L,ne),E=Z.get(b,T.length),E.init(L),E.state.textureUnits=We.getTextureUnits(),T.push(E),Tt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?Qt.setFromArrayCamera(L):nt.setFromProjectionMatrix(Tt,ti,L.reversedDepth),Jn=this.localClippingEnabled,It=J.init(this.clippingPlanes,Jn),R=fe.get(b,_.length),R.init(),_.push(R),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Pe=P.xr.getDepthSensingMesh();Pe!==null&&tu(Pe,L,-1/0,P.sortObjects)}tu(b,L,0,P.sortObjects),R.finish(),k!==null&&k.updateLights(E.state.lightsArray),P.sortObjects===!0&&R.sort($e,Bt),Kn=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Kn&&Re.addToRenderList(R,b),this.info.autoReset===!0&&this.info.reset(),It===!0&&J.beginShadows();let H=E.state.shadowsArray;if(ue.render(H,b,L),It===!0&&J.endShadows(),(z&&D.hasRenderPass())===!1){let Pe=R.opaque,me=R.transmissive;if(E.setupLights(),L.isArrayCamera){let be=L.cameras;if(me.length>0)for(let De=0,He=be.length;De<He;De++){let it=be[De];$f(Pe,me,b,it)}Kn&&Re.render(b);for(let De=0,He=be.length;De<He;De++){let it=be[De];Xf(R,b,it,it.viewport)}}else me.length>0&&$f(Pe,me,b,L),Kn&&Re.render(b),Xf(R,b,L)}ne!==null&&$===0&&(We.updateMultisampleRenderTarget(ne),We.updateRenderTargetMipmap(ne)),z&&D.end(P),b.isScene===!0&&b.onAfterRender(P,b,L),ge.resetDefaultState(),q=-1,ie=null,T.pop(),T.length>0?(E=T[T.length-1],We.setTextureUnits(E.state.textureUnits),It===!0&&J.setGlobalState(P.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?R=_[_.length-1]:R=null,k!==null&&k.renderEnd()};function tu(b,L,W,z){if(b.visible===!1)return;if(b.layers.test(L.layers)){if(b.isGroup)W=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(L);else if(b.isLight)E.pushLight(b),b.castShadow&&E.pushShadow(b);else if(b.isSprite){let Pe=L.isArrayCamera?Qt:nt;if(!b.frustumCulled||b.intersectsFrustum(Pe)){z&&en.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Tt);let me=se.update(b),be=b.material;be.visible&&R.push(b,me,be,W,en.z,null,L)}}else if(b.isMesh||b.isLine||b.isPoints){let Pe=L.isArrayCamera?Qt:nt;if(!b.frustumCulled||b.intersectsFrustum(Pe)){let me=se.update(b),be=b.material;if(z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),en.copy(b.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),en.copy(me.boundingSphere.center)),en.applyMatrix4(b.matrixWorld).applyMatrix4(Tt)),Array.isArray(be)){let De=me.groups;for(let He=0,it=De.length;He<it;He++){let Le=De[He],je=be[Le.materialIndex];je&&je.visible&&R.push(b,me,je,W,en.z,Le,L)}}else be.visible&&R.push(b,me,be,W,en.z,null,L)}}}let pe=b.children;for(let Pe=0,me=pe.length;Pe<me;Pe++)tu(pe[Pe],L,W,z)}function Xf(b,L,W,z){let{opaque:H,transmissive:pe,transparent:Pe}=b;E.setupLightsView(W),It===!0&&J.setGlobalState(P.clippingPlanes,W),z&&de.viewport(we.copy(z)),H.length>0&&il(H,L,W),pe.length>0&&il(pe,L,W),Pe.length>0&&il(Pe,L,W),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function $f(b,L,W,z){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[z.id]===void 0){let Le=At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[z.id]=new gn(1,1,{generateMipmaps:!0,type:Le?yi:Ln,minFilter:hs,samples:Math.max(4,Rt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let pe=E.state.transmissionRenderTarget[z.id],Pe=z.viewport||we;pe.setSize(Pe.z*P.transmissionResolutionScale,Pe.w*P.transmissionResolutionScale);let me=P.getRenderTarget(),be=P.getActiveCubeFace(),De=P.getActiveMipmapLevel();P.setRenderTarget(pe),P.getClearColor(Q),Me=P.getClearAlpha(),Me<1&&P.setClearColor(16777215,.5),P.clear(),Kn&&Re.render(W);let He=P.toneMapping;P.toneMapping=zi;let it=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),E.setupLightsView(z),It===!0&&J.setGlobalState(P.clippingPlanes,z),il(b,W,z),We.updateMultisampleRenderTarget(pe),We.updateRenderTargetMipmap(pe),At.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let je=0,Lt=L.length;je<Lt;je++){let Mt=L[je],{object:vt,geometry:rn,material:Ie,group:fn}=Mt;if(Ie.side===In&&vt.layers.test(z.layers)){let ht=Ie.side;Ie.side=_n,Ie.needsUpdate=!0,qf(vt,W,z,rn,Ie,fn),Ie.side=ht,Ie.needsUpdate=!0,Le=!0}}Le===!0&&(We.updateMultisampleRenderTarget(pe),We.updateRenderTargetMipmap(pe))}P.setRenderTarget(me,be,De),P.setClearColor(Q,Me),it!==void 0&&(z.viewport=it),P.toneMapping=He}function il(b,L,W){let z=L.isScene===!0?L.overrideMaterial:null;for(let H=0,pe=b.length;H<pe;H++){let Pe=b[H],{object:me,geometry:be,group:De}=Pe,He=Pe.material;He.allowOverride===!0&&z!==null&&(He=z),me.layers.test(W.layers)&&qf(me,L,W,be,He,De)}}function qf(b,L,W,z,H,pe){k!==null&&H.isNodeMaterial&&k.setObject(b,H),b.onBeforeRender(P,L,W,z,H,pe),b.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),H.onBeforeRender(P,L,W,z,b,pe),H.transparent===!0&&H.side===In&&H.forceSinglePass===!1?(H.side=_n,H.needsUpdate=!0,P.renderBufferDirect(W,L,z,H,b,pe),H.side=_i,H.needsUpdate=!0,P.renderBufferDirect(W,L,z,H,b,pe),H.side=In):P.renderBufferDirect(W,L,z,H,b,pe),b.onAfterRender(P,L,W,z,H,pe)}function Yf(b){let L=0;for(let W of b)W.texture!==null&&L++;return L}function Oa(b,L,W){L.isScene!==!0&&(L=zn);let z=Be.get(b),H=E.state.lights,pe=E.state.shadowsArray,Pe=H.state.version,me=ee.getParameters(b,H.state,pe,L,W,E.state.lightProbeGridArray),be=ee.getProgramCacheKey(me),De=z.programs;z.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?L.environment:null,z.fog=L.fog;let He=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;z.envMap=A.get(b.envMap||z.environment,He),z.envMapRotation=z.environment!==null&&b.envMap===null?L.environmentRotation:b.envMapRotation,De===void 0&&(b.addEventListener("dispose",Ke),De=new Map,z.programs=De,z.programVariants=new Map);let it=De.get(be);if(it!==void 0){if(z.currentProgram===it&&z.lightsStateVersion===Pe)return Jf(b,me),it}else me.uniforms=ee.getUniforms(b),k!==null&&b.isNodeMaterial&&k.build(b,W,me),b.onBeforeCompile(me,P),it=ee.acquireProgram(me,be),De.set(be,it),z.uniforms=me.uniforms;let Le=z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Le.clippingPlanes=J.uniform),Jf(b,me),z.needsLights=q0(b),z.lightsStateVersion=Pe,z.needsLights&&(Le.ambientLightColor.value=H.state.ambient,Le.sunLights.value=H.state.sun,Le.sunLightShadows.value=H.state.sunShadow,Le.directionalLights.value=H.state.directional,Le.directionalLightShadows.value=H.state.directionalShadow,Le.spotLights.value=H.state.spot,Le.spotLightShadows.value=H.state.spotShadow,Le.rectAreaLights.value=H.state.rectArea,Le.ltc_1.value=H.state.rectAreaLTC1,Le.ltc_2.value=H.state.rectAreaLTC2,Le.pointLights.value=H.state.point,Le.pointLightShadows.value=H.state.pointShadow,Le.hemisphereLights.value=H.state.hemi,Le.sunShadowMatrix.value=H.state.sunShadowMatrix,Le.sunShadowCascade.value=H.state.sunShadowCascade,Le.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Le.spotLightMatrix.value=H.state.spotLightMatrix,Le.spotLightMap.value=H.state.spotLightMap,Le.pointShadowMatrix.value=H.state.pointShadowMatrix),z.numLightProbeGrids=Yf(E.state.lightProbeGridArray),z.currentProgram=it,z.uniformsList=null,it}function W0(b,L,W,z,H){let pe=Be.get(b),Pe=pe.currentProgram.id+","+z+","+H,me=pe.programVariants.get(Pe);return me===void 0?(me=Oa(b,L,W),pe.programVariants.set(Pe,me)):(pe.currentProgram=me,pe.uniformsList=null,pe.outputColorSpace=z,pe.toneMapping=H),me}function Zf(b){if(b.uniformsList===null){let L=b.currentProgram.getUniforms();b.uniformsList=ta.seqWithValue(L.seq,b.uniforms)}return b.uniformsList}function Jf(b,L){let W=Be.get(b);W.outputColorSpace=L.outputColorSpace,W.batching=L.batching,W.batchingColor=L.batchingColor,W.instancing=L.instancing,W.instancingColor=L.instancingColor,W.instancingMorph=L.instancingMorph,W.skinning=L.skinning,W.morphTargets=L.morphTargets,W.morphNormals=L.morphNormals,W.morphColors=L.morphColors,W.morphTargetsCount=L.morphTargetsCount,W.numClippingPlanes=L.numClippingPlanes,W.numIntersection=L.numClipIntersection,W.vertexAlphas=L.vertexAlphas,W.vertexTangents=L.vertexTangents,W.toneMapping=L.toneMapping}function X0(b,L,W,z,H){L.isScene!==!0&&(L=zn),We.resetTextureUnits();let pe=L.fog,Pe=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?L.environment:null,me=ne===null?P.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:st.workingColorSpace,be=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,De=A.get(z.envMap||Pe,be),He=z.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,it=!!W.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Le=!!W.morphAttributes.position,je=!!W.morphAttributes.normal,Lt=!!W.morphAttributes.color,Mt=zi;z.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Mt=P.toneMapping);let vt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,rn=vt!==void 0?vt.length:0,Ie=Be.get(z),fn=E.state.lights;if(It===!0&&(Jn===!0||b!==ie)){let bt=b===ie&&z.id===q;J.setState(z,b,bt)}let ht=!1,Ks=!1;z.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==fn.state.version||H.isBatchedMesh&&Ie.batching===!1||!H.isBatchedMesh&&Ie.batching===!0||H.isBatchedMesh&&Ie.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Ie.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Ie.instancing===!1||!H.isInstancedMesh&&Ie.instancing===!0||H.isSkinnedMesh&&Ie.skinning===!1||!H.isSkinnedMesh&&Ie.skinning===!0||H.isInstancedMesh&&Ie.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ie.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ie.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ie.instancingMorph===!1&&H.morphTexture!==null||Ie.envMap!==De||z.fog===!0&&Ie.fog!==pe||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==J.numPlanes||Ie.numIntersection!==J.numIntersection)||Ie.vertexAlphas!==He||Ie.vertexTangents!==it||Ie.morphTargets!==Le||Ie.morphNormals!==je||Ie.morphColors!==Lt||Ie.morphTargetsCount!==rn||Ie.numLightProbeGrids!==Yf(E.state.lightProbeGridArray)?ht=!0:(Ie.outputColorSpace!==me||Ie.toneMapping!==Mt)&&(Ks=!0):(ht=!0,Ie.__version=z.version);let an=Ie.currentProgram;(ht===!0||Ks===!0)&&(an=Ks===!0?W0(z,L,H,me,Mt):Oa(z,L,H),k&&z.isNodeMaterial&&k.onUpdateProgram(z,an,Ie));let sl=!1,bs=!1,js=!1,ct=an.getUniforms(),Kt=Ie.uniforms;if(de.useProgram(an.program)&&(sl=!0,bs=!0,js=!0),z.id!==q&&(q=z.id,bs=!0),sl||ie!==b){de.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ct.setValue(F,"projectionMatrix",b.projectionMatrix),ct.setValue(F,"viewMatrix",b.matrixWorldInverse);let Wt=ct.map.cameraPosition;Wt!==void 0&&Wt.setValue(F,ci.setFromMatrixPosition(b.matrixWorld)),Rt.logarithmicDepthBuffer&&ct.setValue(F,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ct.setValue(F,"isOrthographic",b.isOrthographicCamera===!0),ie!==b&&(ie=b,bs=!0,js=!0)}if(Ie.needsLights&&(fn.state.sunShadowMap.length>0&&ct.setValue(F,"sunShadowMap",fn.state.sunShadowMap,We),fn.state.directionalShadowMap.length>0&&ct.setValue(F,"directionalShadowMap",fn.state.directionalShadowMap,We),fn.state.spotShadowMap.length>0&&ct.setValue(F,"spotShadowMap",fn.state.spotShadowMap,We),fn.state.pointShadowMap.length>0&&ct.setValue(F,"pointShadowMap",fn.state.pointShadowMap,We)),H.isSkinnedMesh){ct.setOptional(F,H,"bindMatrix"),ct.setOptional(F,H,"bindMatrixInverse");let bt=H.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),ct.setValue(F,"boneTexture",bt.boneTexture,We))}H.isBatchedMesh&&(ct.setOptional(F,H,"batchingTexture"),ct.setValue(F,"batchingTexture",H._matricesTexture,We),ct.setOptional(F,H,"batchingIdTexture"),ct.setValue(F,"batchingIdTexture",H._indirectTexture,We),ct.setOptional(F,H,"batchingColorTexture"),H._colorsTexture!==null&&ct.setValue(F,"batchingColorTexture",H._colorsTexture,We));let ui=W.morphAttributes;if((ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)&&I.update(H,W,an),(bs||Ie.receiveShadow!==H.receiveShadow)&&(Ie.receiveShadow=H.receiveShadow,ct.setValue(F,"receiveShadow",H.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&L.environment!==null&&(Kt.envMapIntensity.value=L.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=NS()),bs){if(ct.setValue(F,"toneMappingExposure",P.toneMappingExposure),Ie.needsLights&&$0(Kt,js),pe&&z.fog===!0&&he.refreshFogUniforms(Kt,pe),he.refreshMaterialUniforms(Kt,z,Se,Ue,E.state.transmissionRenderTarget[b.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){let bt=w,Wt=0;for(let Li of E.state.lightProbeGridArray)Li.texture!==null&&(bt.textures[Wt]=Li.texture,bt.min[Wt]=Li.boundingBox.min,bt.max[Wt]=Li.boundingBox.max,bt.resolution[Wt]=Li.resolution,bt.intensity[Wt]=Li.intensity,Wt++);for(let Li in bt)bt[Li].length=Wt;Kt.probesSH.value=bt.textures,Kt.probesMin.value=bt.min,Kt.probesMax.value=bt.max,Kt.probesResolution.value=bt.resolution,Kt.probesIntensity.value=bt.intensity}ta.upload(F,Zf(Ie),Kt,We)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(ta.upload(F,Zf(Ie),Kt,We),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ct.setValue(F,"center",H.center),ct.setValue(F,"modelViewMatrix",H.modelViewMatrix),ct.setValue(F,"normalMatrix",H.normalMatrix),ct.setValue(F,"modelMatrix",H.matrixWorld),z.uniformsGroups!==void 0){let bt=z.uniformsGroups;for(let Wt=0,Li=bt.length;Wt<Li;Wt++){let jf=bt[Wt];_e.update(jf,an),_e.bind(jf,an)}}return an}function $0(b,L){b.ambientLightColor.needsUpdate=L,b.sunLights.needsUpdate=L,b.sunLightShadows.needsUpdate=L,b.directionalLights.needsUpdate=L,b.directionalLightShadows.needsUpdate=L,b.pointLights.needsUpdate=L,b.pointLightShadows.needsUpdate=L,b.spotLights.needsUpdate=L,b.spotLightShadows.needsUpdate=L,b.rectAreaLights.needsUpdate=L,b.hemisphereLights.needsUpdate=L}function q0(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(b,L,W){let z=Be.get(b);z.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Be.get(b.texture).__webglTexture=L,Be.get(b.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:W,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,L){let W=Be.get(b);W.__webglFramebuffer=L,W.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(b,L=0,W=0){ne=b,j=L,$=W;let z=null,H=!1,pe=!1;if(b){let me=Be.get(b);if(me.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(F.FRAMEBUFFER,me.__webglFramebuffer),we.copy(b.viewport),Ae.copy(b.scissor),Qe=b.scissorTest,de.viewport(we),de.scissor(Ae),de.setScissorTest(Qe),q=-1;return}else if(me.__webglFramebuffer===void 0)We.setupRenderTarget(b);else if(me.__hasExternalTextures)We.rebindTextures(b,Be.get(b.texture).__webglTexture,Be.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let He=b.depthTexture;if(me.__boundDepthTexture!==He){if(He!==null&&Be.has(He)&&(b.width!==He.image.width||b.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(b)}}let be=b.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(pe=!0);let De=Be.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(De[L])?z=De[L][W]:z=De[L],H=!0):b.samples>0&&We.useMultisampledRTT(b)===!1?z=Be.get(b).__webglMultisampledFramebuffer:Array.isArray(De)?z=De[W]:z=De,we.copy(b.viewport),Ae.copy(b.scissor),Qe=b.scissorTest}else we.copy(ke).multiplyScalar(Se).round(),Ae.copy(dt).multiplyScalar(Se).round(),Qe=Et;if(W!==0&&(z=U),de.bindFramebuffer(F.FRAMEBUFFER,z)&&de.drawBuffers(b,z),de.viewport(we),de.scissor(Ae),de.setScissorTest(Qe),H){let me=Be.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+L,me.__webglTexture,W)}else if(pe){let me=L;for(let be=0;be<b.textures.length;be++){let De=Be.get(b.textures[be]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+be,De.__webglTexture,W,me)}}else if(b!==null&&W!==0){let me=Be.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,me.__webglTexture,W)}q=-1};function Kf(b){let L=Be.get(b);return(L.__readFormat!==b.format||L.__readType!==b.type)&&(L.__readFormat=b.format,L.__readType=b.type,L.__formatReadable=Rt.textureFormatReadable(b.format),L.__typeReadable=Rt.textureTypeReadable(b.type)),L}this.readRenderTargetPixels=function(b,L,W,z,H,pe,Pe,me=0){if(!(b&&b.isWebGLRenderTarget)){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Be.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Pe!==void 0&&(be=be[Pe]),Array.isArray(be)&&(be=be[0]),be){let De=de.getBoundFramebuffer(F.READ_FRAMEBUFFER);de.bindFramebuffer(F.READ_FRAMEBUFFER,be);try{let He=b.textures[me],it=He.format,Le=He.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+me);let je=Kf(He);if(je.__formatReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(je.__typeReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=b.width-z&&W>=0&&W<=b.height-H&&F.readPixels(L,W,z,H,le.convert(it),le.convert(Le),pe)}finally{de.bindFramebuffer(F.READ_FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(b,L,W,z,H,pe,Pe,me=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Be.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Pe!==void 0&&(be=be[Pe]),Array.isArray(be)&&(be=be[0]),be)if(L>=0&&L<=b.width-z&&W>=0&&W<=b.height-H){let De=de.getBoundFramebuffer(F.READ_FRAMEBUFFER);de.bindFramebuffer(F.READ_FRAMEBUFFER,be);let He=b.textures[me],it=He.format,Le=He.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+me);let je=Kf(He);if(je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Lt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Lt),F.bufferData(F.PIXEL_PACK_BUFFER,pe.byteLength,F.STREAM_READ),F.readPixels(L,W,z,H,le.convert(it),le.convert(Le),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),de.bindFramebuffer(F.READ_FRAMEBUFFER,De);let Mt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await cm(F,Mt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Lt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,pe),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Lt),F.deleteSync(Mt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,L=null,W=0){let z=Math.pow(2,-W),H=Math.floor(b.image.width*z),pe=Math.floor(b.image.height*z),Pe=L!==null?L.x:0,me=L!==null?L.y:0;We.setTexture2D(b,0),de.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,W,0,0,Pe,me,H,pe),de.unbindTexture()},this.copyTextureToTexture=function(b,L,W=null,z=null,H=0,pe=0){let Pe,me,be,De,He,it,Le,je,Lt,Mt=b.isCompressedTexture?b.mipmaps[pe]:b.image;if(W!==null)Pe=W.max.x-W.min.x,me=W.max.y-W.min.y,be=W.isBox3?W.max.z-W.min.z:1,De=W.min.x,He=W.min.y,it=W.isBox3?W.min.z:0;else{let ct=Math.pow(2,-H);Pe=Math.floor(b.width*ct),me=Math.floor(b.height*ct),b.isDataArrayTexture?be=Mt.depth:b.isData3DTexture?be=Math.floor(Mt.depth*ct):be=1,De=0,He=0,it=0}z!==null?(Le=z.x,je=z.y,Lt=z.z):(Le=0,je=0,Lt=0);let vt=le.convert(L.format),rn=le.convert(L.type),Ie;L.isData3DTexture?(We.setTexture3D(L,0),Ie=F.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(We.setTexture2DArray(L,0),Ie=F.TEXTURE_2D_ARRAY):(We.setTexture2D(L,0),Ie=F.TEXTURE_2D),de.activeTexture(F.TEXTURE0),de.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,L.flipY),de.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),de.pixelStorei(F.UNPACK_ALIGNMENT,L.unpackAlignment);let fn=de.getParameter(F.UNPACK_ROW_LENGTH),ht=de.getParameter(F.UNPACK_IMAGE_HEIGHT),Ks=de.getParameter(F.UNPACK_SKIP_PIXELS),an=de.getParameter(F.UNPACK_SKIP_ROWS),sl=de.getParameter(F.UNPACK_SKIP_IMAGES);de.pixelStorei(F.UNPACK_ROW_LENGTH,Mt.width),de.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Mt.height),de.pixelStorei(F.UNPACK_SKIP_PIXELS,De),de.pixelStorei(F.UNPACK_SKIP_ROWS,He),de.pixelStorei(F.UNPACK_SKIP_IMAGES,it);let bs=b.isDataArrayTexture||b.isData3DTexture,js=L.isDataArrayTexture||L.isData3DTexture;if(b.isDepthTexture){let ct=Be.get(b),Kt=Be.get(L),ui=Be.get(ct.__renderTarget),bt=Be.get(Kt.__renderTarget);de.bindFramebuffer(F.READ_FRAMEBUFFER,ui.__webglFramebuffer),de.bindFramebuffer(F.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Wt=0;Wt<be;Wt++)bs&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Be.get(b).__webglTexture,H,it+Wt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Be.get(L).__webglTexture,pe,Lt+Wt)),F.blitFramebuffer(De,He,De+Pe,He+me,Le,je,Le+Pe,je+me,F.DEPTH_BUFFER_BIT,F.NEAREST);de.bindFramebuffer(F.READ_FRAMEBUFFER,null),de.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(H!==0||b.isRenderTargetTexture||Be.has(b)){let ct=Be.get(b),Kt=Be.get(L);de.bindFramebuffer(F.READ_FRAMEBUFFER,V),de.bindFramebuffer(F.DRAW_FRAMEBUFFER,X);for(let ui=0;ui<be;ui++)bs?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ct.__webglTexture,H,it+ui):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ct.__webglTexture,H),js?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Kt.__webglTexture,pe,Lt+ui):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Kt.__webglTexture,pe),H!==0?F.blitFramebuffer(De,He,De+Pe,He+me,Le,je,Le+Pe,je+me,F.COLOR_BUFFER_BIT,F.NEAREST):js?F.copyTexSubImage3D(Ie,pe,Le,je,Lt+ui,De,He,Pe,me):F.copyTexSubImage2D(Ie,pe,Le,je,De,He,Pe,me);de.bindFramebuffer(F.READ_FRAMEBUFFER,null),de.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else js?b.isDataTexture||b.isData3DTexture?F.texSubImage3D(Ie,pe,Le,je,Lt,Pe,me,be,vt,rn,Mt.data):L.isCompressedArrayTexture?F.compressedTexSubImage3D(Ie,pe,Le,je,Lt,Mt.width,Mt.height,be,vt,Mt.data):F.texSubImage3D(Ie,pe,Le,je,Lt,Pe,me,be,vt,rn,Mt):b.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,pe,Le,je,Pe,me,vt,rn,Mt.data):b.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,pe,Le,je,Mt.width,Mt.height,vt,Mt.data):F.texSubImage2D(F.TEXTURE_2D,pe,Le,je,Pe,me,vt,rn,Mt);de.pixelStorei(F.UNPACK_ROW_LENGTH,fn),de.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ht),de.pixelStorei(F.UNPACK_SKIP_PIXELS,Ks),de.pixelStorei(F.UNPACK_SKIP_ROWS,an),de.pixelStorei(F.UNPACK_SKIP_IMAGES,sl),pe===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&F.generateMipmap(Ie),de.unbindTexture()},this.initRenderTarget=function(b){Be.get(b).__webglFramebuffer===void 0&&We.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?We.setTextureCube(b,0):b.isData3DTexture?We.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?We.setTexture2DArray(b,0):We.setTexture2D(b,0),de.unbindTexture()},this.resetState=function(){j=0,$=0,ne=null,de.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}});function th(n,e){let t=e.grain,i={grainFreq:{value:t?new N(t[0],t[1],t[2]):new N},grainHow:{value:t?new N(t[3],t[4],t[5]):new N},glow:{value:new qe(0)}};n.userData.own=i,n.onBeforeCompile=s=>{Object.assign(s.uniforms,un,i),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vAt;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vAt=position*vec3(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz),length(modelMatrix[2].xyz));`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vAt; uniform vec3 grainFreq,grainHow,glow,printBack,printLine; uniform float print,every;uniform vec2 turn;uniform vec3 roomTop,roomSide,roomFloor;${t?DS:""}`).replace("void main() {",US+`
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
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>t?"grain":"plain"}function us(n,{map:e,occ:t}={}){if(n.alpha!==void 0&&n.alpha<1){let s=new Zr({color:bi(...n.colour),transparent:!0,opacity:n.alpha,depthWrite:!1,roughness:.15});return s.userData={finish:n,clear:!0,own:null},th(s,n),So(s)}let i=new Zr({color:bi(...n.colour),metalness:n.metal,roughness:1-n.smooth,vertexColors:!!t});return e&&(i.map=e.albedo,i.normalMap=e.normal,i.normalScale.setScalar(n.bump)),n.glow&&i.emissive.setRGB(...n.glow.map(s=>s),gi),i.userData.finish=n,th(i,n),So(i)}function So(n){return wd.add(n),n.clippingPlanes=ra?Td:Qc,n.clipShadows=!0,n.side=ra&&!n.userData.clear&&!n.userData.ghost?In:_i,n.addEventListener("dispose",()=>wd.delete(n)),n}function ih(n){if(n!==ra){ra=n;for(let e of wd)e.clippingPlanes=n?Td:Qc,!e.userData.clear&&!e.userData.ghost&&(e.side=n?In:_i),e.needsUpdate=!0}}function Zm(n){if(n.userData.asGhost)return n.userData.asGhost;let e=new cn({transparent:!0,depthWrite:!1,clipping:!0,uniforms:{colour:{value:n.color.clone()},glow:{value:new qe(0)},solid:{value:0},fade:{value:1},...un},vertexShader:`varying vec3 vN,vV;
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
}`});return e.userData={ghost:!0,own:e.uniforms},n.userData.asGhost=e,So(e)}function sh(n,e,t){let i=e==="ghost"?Zm(n):n;if(!t)return i;if(i.userData.asLit)return i.userData.asLit;let s=i.clone();return i.userData.ghost?(s.uniforms={...Wc.clone({colour:i.uniforms.colour,glow:i.uniforms.glow,solid:i.uniforms.solid,fade:i.uniforms.fade}),...un},s.uniforms.colour.value.lerp(eh,.6),s.uniforms.glow.value.copy(Ed),s.userData={ghost:!0,own:s.uniforms}):i.userData.clear?(s.color.copy(Ym(i)),s.userData={clear:!0,finish:i.userData.finish},th(s,i.userData.finish)):(s.userData={finish:i.userData.finish},s.color.copy(Ym(i)),th(s,i.userData.finish),s.userData.own.glow.value.copy(Ed)),i.userData.asLit=s,So(s)}function Jm(n,e,t){if(n.userData.asTint)return n.userData.asTint;let i=n.userData.finish,s=n.userData.clear?us(i):us(i,{map:n.map&&{albedo:n.map,normal:n.normalMap}});return s.color.lerp(eh,e),s.userData.own.glow.value.copy(Ed).multiplyScalar(t),n.userData.asTint=s}function Km(n){let e=Zm(n).clone();return e.uniforms={colour:{value:n.color.clone()},glow:{value:new qe(0)},solid:{value:1},fade:{value:1},...un},e.userData={ghost:!0,own:e.uniforms},So(e)}function jm(n){let e={colour:{value:bi(...n.colour)},lit:{value:0},every:{value:n.every},phase:{value:0}},t=(i,s)=>{let r=new cn({transparent:!0,depthWrite:!1,depthFunc:s?Or:Rs,uniforms:{...e,strength:{value:i}},vertexShader:"uniform float every;varying float vA;varying vec3 vN,vV;void main(){vec4 p=modelViewMatrix*vec4(position,1.);vN=normalize(mat3(viewMatrix)*mat3(modelMatrix)*normal);vV=-p.xyz;vA=uv.y/max(every,.001);gl_Position=projectionMatrix*p;}",fragmentShader:`uniform vec3 colour;uniform float lit,phase,strength;varying float vA;varying vec3 vN,vV;void main(){
float p=fract(vA-phase),blur=clamp(fwidth(vA)*2.,0.,1.);float pulse=smoothstep(.42,.94,p)*(1.-smoothstep(.95,1.,p));pulse=mix(pulse,.3,blur);
float facing=clamp(dot(normalize(vN),normalize(vV)),0.,1.);vec3 c=mix(colour,vec3(1.),pulse*pulse*.55)*(.75+pulse*1.5);
gl_FragColor=vec4(c,(.26+.74*pulse)*(.35+.65*facing)*lit*strength);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});return r.userData.ghost=!0,r};return{u:e,behind:t(n.hidden,!0),seen:t(1,!1)}}var bi,sa,un,ds,ra,Qc,Td,wd,eh,Ed,DS,US,bo,Ym,nh,Us=Nt(()=>{vn();bi=(n,e,t)=>new qe().setRGB(n,e,t,Xt),sa=n=>new qe(n),un={print:{value:0},printBack:{value:sa(1192783)},printLine:{value:sa(9425128)},every:{value:9},turn:{value:new Xe(1,0)},roomTop:{value:bi(.52,.56,.62).multiplyScalar(.62)},roomSide:{value:bi(.44,.47,.52).multiplyScalar(.5)},roomFloor:{value:bi(.34,.35,.38).multiplyScalar(.42)}},ds=new Gn(new N(0,0,1),0),ra=!1,Qc=[],Td=[ds],wd=new Set,eh=bi(.2,.85,1),Ed=bi(.1,.72,.78),DS=`
vec3 naHash(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx)*2.-1.;}
vec4 naNoise(vec3 x){vec3 i=floor(x),w=fract(x);vec3 u=w*w*w*(w*(w*6.-15.)+10.),du=30.*w*w*(w*(w-2.)+1.);
vec3 ga=naHash(i),gb=naHash(i+vec3(1,0,0)),gc=naHash(i+vec3(0,1,0)),gd=naHash(i+vec3(1,1,0)),ge=naHash(i+vec3(0,0,1)),gf=naHash(i+vec3(1,0,1)),gg=naHash(i+vec3(0,1,1)),gh=naHash(i+vec3(1));
float va=dot(ga,w),vb=dot(gb,w-vec3(1,0,0)),vc=dot(gc,w-vec3(0,1,0)),vd=dot(gd,w-vec3(1,1,0)),ve=dot(ge,w-vec3(0,0,1)),vf=dot(gf,w-vec3(1,0,1)),vg=dot(gg,w-vec3(0,1,1)),vh=dot(gh,w-1.);
float v=mix(mix(mix(va,vb,u.x),mix(vc,vd,u.x),u.y),mix(mix(ve,vf,u.x),mix(vg,vh,u.x),u.y),u.z);
vec3 d=mix(mix(mix(ga,gb,u.x),mix(gc,gd,u.x),u.y),mix(mix(ge,gf,u.x),mix(gg,gh,u.x),u.y),u.z)+du*vec3(mix(mix(vb-va,vd-vc,u.y),mix(vf-ve,vh-vg,u.y),u.z),mix(mix(vc-va,vd-vb,u.x),mix(vg-ve,vh-vf,u.x),u.z),mix(mix(ve-va,vf-vb,u.x),mix(vg-vc,vh-vd,u.x),u.y));
return vec4(v*.75+.5,d*.75);}`,US=`
float naSm(float t){t=clamp(t,0.,1.);return t*t*(3.-2.*t);}
vec3 naBox(vec3 d,vec3 at,float w,float h,float power,vec3 tint,float blur){vec3 n=normalize(at);float f=dot(d,n);if(f<=.02)return vec3(0.);vec3 r=normalize(cross(abs(n.y)>.95?vec3(0,0,1):vec3(0,1,0),n)),t=cross(n,r);float x=abs(dot(d,r)/f),y=abs(dot(d,t)/f),soft=.05+blur*1.1;
return tint*power*(1.-naSm((x-w+soft*.5)/soft))*(1.-naSm((y-h+soft*.5)/soft))*(w/(w+blur*.75))*(h/(h+blur*.75));}
vec3 naRoom(vec3 d,float blur){float up=d.y*.5+.5,e=.12+blur*.35;vec3 c=mix(vec3(.055,.058,.065),vec3(.2,.22,.25),clamp((up-.5+e)/(2.*e),0.,1.));c=mix(c,vec3(.3,.32,.35),mix(.5-e,.5+e,naSm(up))*.4);
vec3 warm=vec3(1.,.97,.93),cool=vec3(.9,.96,1.);return c+naBox(d,vec3(-.75,.75,-.75),.5,.36,4.6,warm,blur)+naBox(d,vec3(.05,1.,.15),1.,.24,3.4,cool,blur)+naBox(d,vec3(1.,.12,-.35),.13,.7,3.4,cool,blur)+naBox(d,vec3(-.85,.18,.7),.1,.65,3.8,cool,blur);}
void naLight(vec3 n,vec3 v,vec3 albedo,float metal,float rough,inout ReflectedLight l){
vec3 r=inverseTransformDirection(reflect(-v,n),viewMatrix);r=vec3(-r.x*turn.x-r.z*turn.y,r.y,-r.x*turn.y+r.z*turn.x);
float k=rough*rough,fr=pow(1.-clamp(dot(n,v),0.,1.),4.),graze=clamp(1.-rough+.04+.96*metal,0.,1.);
l.indirectSpecular=naRoom(r,clamp(rough*(1.7-.7*rough),0.,1.))*mix(mix(vec3(.04),albedo,metal),vec3(graze),fr)/(k*k+1.);
float y=inverseTransformDirection(n,viewMatrix).y,up=max(y,0.),dn=max(-y,0.);l.indirectDiffuse=(roomSide*(1.-up-dn)+roomTop*up+roomFloor*dn)*albedo*.96*(1.-metal);}`;Ye.tonemapping_pars_fragment=Ye.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`vec3 naCurve(vec3 x){return (x*(.2*x+.0696)+.00544)/(x*(.2*x+.29)+.0816)-.0666667;}
vec3 CustomToneMapping(vec3 color){color*=toneMappingExposure;vec3 c=.244161*log(5.555556*max(color,0.)+.047996)/2.302585+.386036;c=(c-.4135884)*1.08+.4135884;c=max((pow(vec3(10.),(c-.386036)/.244161)-.047996)/5.555556,0.);
float l=dot(c,vec3(.2126729,.7151522,.072175));c=max(l+(c-l)*1.04,0.);vec3 w=1./naCurve(vec3(5.3));return clamp(naCurve(c*w)*w,0.,1.);}`);bo=()=>ra,Ym=n=>n.color?n.color.clone().lerp(eh,.6):eh;nh=class{constructor(e){this.renderer=e;let t=this.scene=new Xr,i=Math.PI;this.key=new sr(bi(1,.965,.91),1.9*i),this.fill=new sr(bi(.8,.88,1),.42*i),this.rim=new sr(bi(.86,.94,1),.95*i),this.key.castShadow=!0,this.key.shadow.intensity=.85,this.key.shadow.mapSize.set(2048,2048),this.key.shadow.radius=3,t.add(this.key,this.key.target,this.fill,this.fill.target,this.rim,this.rim.target);let s=new os(2,2);this.size={value:new Xe(1,1)},this.back=new Ft(s,new cn({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{...un,size:this.size,a:{value:sa(3819350)},b:{value:sa(1185566)},c:{value:sa(1514789)}},vertexShader:"varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`varying vec2 vU;uniform vec2 size;uniform vec3 a,b,c,printBack,printLine;uniform float print;
float lines(vec2 p,float every){vec2 d=abs(fract(p/every+.5)-.5)*every,aa=max(fwidth(p),1e-4);vec2 l=clamp((.5+aa*.5-d)/aa,0.,1.);return max(l.x,l.y);}
void main(){vec2 q=(vU-vec2(.5,.56))*vec2(1.05,1.25);float d=smoothstep(0.,.78,length(q));vec3 s=mix(a,b,d);s=mix(s,c,.6*smoothstep(.42,0.,vU.y));
vec2 px=(vU-.5)*size;vec3 p=printBack*(1.15-.45*d);p=mix(p,printLine,lines(px,20.)*.1+lines(px,100.)*.2);vec3 col=mix(s,p,print);
float n=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));gl_FragColor=vec4(max(col+(n-.5)*.0022,0.),1.);
#include <colorspace_fragment>
}`})),this.back.frustumCulled=!1,this.back.renderOrder=-1e3,this.foot={value:new mt},this.floor=new Ft(new os(2,2).rotateX(-i/2),new cn({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{...un,foot:this.foot,colour:{value:sa(3358283)}},vertexShader:"varying vec2 vP;varying vec3 vW;void main(){vP=position.xz;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec2 vP;varying vec3 vW;uniform vec4 foot;uniform vec3 colour;uniform float print;void main(){vec3 v=normalize(isOrthographic?vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):cameraPosition-vW);
float a=(1.-smoothstep(.25,1.,length(vP)))*smoothstep(.03,.3,v.y)*(1.-print);if(a<.002)discard;vec2 q=abs(vW.xz-foot.xy)-foot.zw;float away=length(max(q,0.))/max(1e-4,.35*(foot.z+foot.w));
gl_FragColor=vec4(colour*(1.-.5*exp(-away*away*3.)),a*.92);
#include <colorspace_fragment>
}`})),this.floor.renderOrder=-900,this.shade=new Ft(new os(2,2).rotateX(-i/2),new no({opacity:.6,depthWrite:!1,toneMapped:!1})),this.shade.receiveShadow=!0,this.shade.renderOrder=-899,t.add(this.back,this.floor,this.shade),this.normals=new io({clippingPlanes:Qc,side:In}),this.target=new gn(4,4,{depthTexture:new xi(4,4,Nn)}),this.edgeU={...un,normals:{value:this.target.texture},depth:{value:this.target.depthTexture},near:{value:.1},far:{value:10},flat:{value:0},px:{value:1},ratio:{value:1}},this.edges=new Ft(s,new cn({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:this.edgeU,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D normals,depth;uniform vec3 printLine;uniform float near,far,flat_,px,ratio,print;
float eye(ivec2 p){p=clamp(p,ivec2(0),textureSize(depth,0)-1);float r=texelFetch(depth,p,0).r;return flat_>.5?mix(near,far,r):near*far/(far-r*(far-near));}
vec4 nrm(ivec2 p){return texelFetch(normals,clamp(p,ivec2(0),textureSize(normals,0)-1),0);}
float turn(vec4 a,vec4 b){if(a.a<.5&&b.a<.5)return 0.;if(a.a<.5||b.a<.5)return 1.;return 1.-dot(normalize(a.xyz*2.-1.),normalize(b.xyz*2.-1.));}
void main(){ivec2 p=ivec2(gl_FragCoord.xy);int o=max(1,int(ratio*.75+.5));float d=eye(p),l=eye(p-ivec2(o,0)),r=eye(p+ivec2(o,0)),u=eye(p+ivec2(0,o)),f=eye(p-ivec2(0,o));
float t=max(turn(nrm(p),nrm(p+ivec2(o,0))),turn(nrm(p),nrm(p+ivec2(0,o))));float nr=min(d,min(min(l,r),min(u,f)));float w=(flat_>.5?1.:nr)*px;
float bend=max(abs(l+r-2.*d),abs(u+f-2.*d))/(w*float(o));float a=max(smoothstep(.12,.4,t),smoothstep(4.,9.,bend));gl_FragColor=vec4(printLine*1.15,a*.85*print);
#include <colorspace_fragment>
}`})),this.edgeU.flat_=this.edgeU.flat,this.edges.frustumCulled=!1,this.over=new Xr,this.over.add(this.edges)}update(e,t,i,s){let r=e*Math.PI/180,a=(y,C,w)=>{let R=Math.cos(r),E=Math.sin(r);return new N(-(y*R+w*E),C,-y*E+w*R)},o=t.at,l=Math.max(.02,t.half.length()),c=42*Math.PI/180,h=36*Math.PI/180,d=a(Math.sin(h)*Math.cos(c),-Math.sin(c),Math.cos(h)*Math.cos(c)),u=Math.min(l*1.25,i*.75+l*.3),g=u<l*1.2?this.look:o;this.key.target.position.copy(g),this.key.position.copy(g).addScaledVector(d,-(l*3+u));let p=this.key.shadow.camera;p.left=p.bottom=-u,p.right=p.top=u,p.near=.001,p.far=l*6+u*2,p.updateProjectionMatrix(),this.key.shadow.normalBias=u*.0012,this.key.shadow.bias=-4e-4,this.fill.target.position.copy(o),this.fill.position.copy(o).add(a(.85,.2,-.5)),this.rim.target.position.copy(o),this.rim.position.copy(o).add(a(.5,.55,.75)),un.turn.value.set(Math.cos(r),Math.sin(r));let v=s||t,f=Math.max(.02,v.half.length()),m=Math.max(f*3.2,i*.9);this.floor.position.set(v.at.x,v.at.y-v.half.y-f*.004,v.at.z),this.floor.scale.set(m,1,m),this.shade.position.copy(this.floor.position),this.shade.scale.copy(this.floor.scale),this.foot.value.set(v.at.x,v.at.z,v.half.x*.92,v.half.z*.92)}look=new N;showFloor(e){this.floor.visible=this.shade.visible=e}render(e,t,i,s){let r=this.renderer,a=e.position.y-this.floor.position.y,o=e.getWorldDirection(new N);if(this.size.value.set(t,i),this.shade.material.opacity=.6*od.smoothstep(-o.y,.03,.3)*(1-un.print.value)*(a>0?1:0),un.every.value=Math.max(7,i*r.getPixelRatio()/95),r.render(this.scene,e),un.print.value<=0)return;let l=r.getPixelRatio(),c=Math.round(t*l),h=Math.round(i*l);(this.target.width!==c||this.target.height!==h)&&this.target.setSize(c,h),this.normals.clippingPlanes=ra?Td:Qc;let d=[this.back.visible,this.floor.visible,this.shade.visible];this.back.visible=this.floor.visible=this.shade.visible=!1,this.scene.overrideMaterial=this.normals,e.layers.set(0),r.setRenderTarget(this.target),r.setClearColor(0,0),r.clear(),r.render(this.scene,e),r.setRenderTarget(null),this.scene.overrideMaterial=null,e.layers.enableAll(),[this.back.visible,this.floor.visible,this.shade.visible]=d;let u=this.edgeU,g=e.isOrthographicCamera;u.near.value=e.near,u.far.value=e.far,u.flat.value=g?1:0,u.ratio.value=l,u.px.value=g?(e.top-e.bottom)/h:2/e.projectionMatrix.elements[5]/h;let p=r.autoClear;r.autoClear=!1,r.render(this.over,e),r.autoClear=p}}});function aa(n,e,t,i,s,r){s=Math.max(1,s|0),r=Math.max(1,r|0);let a=n*s/t,o=e*r/i,l=Math.floor(a),c=Math.floor(o),h=a-l,d=o-c;h=h*h*(3-2*h),d=d*d*(3-2*d);let u=l%s,g=(u+1)%s,p=c%r,v=(p+1)%r,f=rh(u,p),m=rh(u,v),y=f+(rh(g,p)-f)*h,C=m+(rh(g,v)-m)*h;return y+(C-y)*d}function Eo(n){if(Ad.has(n))return Ad.get(n);let[e,t,i,s]=zS[n]||[256,1024,.6,BS(n)],r=new Float32Array(e*t),a=new Float32Array(e*t).fill(1);s(e,t,r,a);let o=new Uint8Array(e*t*4),l=new Uint8Array(e*t*4);wo(e,t,(d,u,g)=>{let p=Math.min(255,Math.max(0,Math.round(a[g]*255))),v=r[u*e+(d+1)%e]-r[u*e+(d+e-1)%e],f=r[(u+1)%t*e+d]-r[(u+t-1)%t*e+d],m=Math.hypot(v,f,1),y=g*4;o[y]=o[y+1]=o[y+2]=p,o[y+3]=l[y+3]=255,l[y]=(-v/m*.5+.5)*255,l[y+1]=(-f/m*.5+.5)*255,l[y+2]=(1/m*.5+.5)*255});let c=(d,u)=>{let g=new qr(d,e,t);return g.wrapS=g.wrapT=kr,g.minFilter=hs,g.magFilter=tn,g.generateMipmaps=!0,g.anisotropy=4,g.colorSpace=u,g.needsUpdate=!0,g},h={albedo:c(o,Xt),normal:c(l,Si),tile:i};return Ad.set(n,h),h}var FS,rh,wo,Rd,OS,kS,BS,zS,Ad,Cd=Nt(()=>{vn();FS={0:" ### #   ##  ### # ###  ##   # ### ",1:"  #   ##    #    #    #    #   ### ",2:" ### #   #    #   #   #   #   #####",3:"####     #    # ###     #    ##### ",4:"   #   ##  # # #  # #####   #    # ",5:"######    ####     #    ##   # ### ",6:" ### #    #    #### #   ##   # ### ",7:"#####    #   #   #   #    #    #   ",8:" ### #   ##   # ### #   ##   # ### ",9:" ### #   ##   # ####    #    # ### ",A:" ### #   ##   #######   ##   ##   #",B:"#### #   ##   ##### #   ##   ##### ",C:" #####    #    #    #    #     ####",E:"######    #    #### #    #    #####",I:" ###   #    #    #    #    #   ### ",L:"#    #    #    #    #    #    #####",M:"#   ### ### # ## # ##   ##   ##   #",N:"#   ###  ## # ##  ###   ##   ##   #",O:" ### #   ##   ##   ##   ##   # ### ",P:"#### #   ##   ##### #    #    #    ",R:"#### #   ##   ##### # #  #  # #   #",S:" #####    #     ###     #    ##### ",T:"#####  #    #    #    #    #    #  ",U:"#   ##   ##   ##   ##   ##   # ### ",V:"#   ##   ##   ##   ##   # # #   #  ",X:"#   ##   # # #   #   # # #   ##   #",D:"#### #   ##   ##   ##   ##   ##### ",F:"######    #    #### #    #    #    ",G:" #####    #    #  ###   ##   # ### ",H:"#   ##   ##   #######   ##   ##   #",J:"  ###   #    #    #    # #  #  ##  ",K:"#   ##  # # #  ##   # #  #  # #   #",Q:" ### #   ##   ##   ## # ##  #  ## #",W:"#   ##   ##   ## # ## # ### ###   #",Y:"#   ##   # # #   #    #    #    #  ",Z:"#####    #   #   #   #   #    #####","/":"    #    #   #   #   #   #    #    ","-":"               #####               ",".":"                          ##   ##  "},rh=(n,e)=>{let t=Math.imul(n,374761393)+Math.imul(e,668265263)>>>0;return t=Math.imul(t^t>>>13,1274126177)>>>0,((t^t>>>16)&16777215)/16777215};wo=(n,e,t)=>{for(let i=0;i<e;i++)for(let s=0;s<n;s++)t(s,i,i*n+s)},Rd=(n,e)=>(t,i,s,r)=>wo(t,i,(a,o,l)=>{s[l]=aa(a,o,t,i,t/2,5)*n*1.6+aa(a,o,t,i,t/4,i/4)*.25,r[l]=e+(1-e)*(.6+.4*aa(a,o,t,i,8,30))}),OS=(n,e,t,i)=>wo(n,e,(s,r,a)=>{let o=aa(s,r,n,e,n/2,e/2);t[a]=aa(s,r,n,e,n,e)*.5+o*.4,i[a]=.82+.18*o}),kS=n=>(e,t,i,s)=>wo(e,t,(r,a,o)=>{let l=(r/e+a/t)*n,c=2*(l-Math.floor(l))-1,h=Math.sqrt(Math.max(0,1-c*c)),d=aa(r,a,e,t,e/2,15);i[o]=h*3+d*.2,s[o]=.5+.5*h**.6-d*.06}),BS=n=>(e,t,i,s)=>{Rd(.3,.88)(e,t,i,s);let r=new Float32Array(e*t),a=2,o=6*a,l=Math.max(0,Math.trunc((t-n.length*o)/2));for(let c of[.5,0]){let h=Math.round(c*e)-7*a/2;[...n.toUpperCase()].forEach((d,u)=>{let g=FS[d];if(g){for(let p=0;p<7;p++)for(let v=0;v<5;v++)if(g[p*5+v]!==" ")for(let f=0;f<a;f++)for(let m=0;m<a;m++)r[(l+u*o+v*a+f)%t*e+((h+p*a+m)%e+e)%e]=1}})}wo(e,t,(c,h,d)=>{let u=0;for(let p=-1;p<2;p++)for(let v=-1;v<2;v++)u+=r[(h+p+t)%t*e+(c+v+e)%e];let g=u/9;i[d]+=g*2.2,s[d]+=(1-s[d])*g*.8})},zS={Plastic:[128,512,.25,Rd(.35,.9)],Xlpe:[128,512,.25,Rd(.2,.95)],Semicon:[128,512,.15,OS],StrandedConductor:[128,256,.12,kS(14)]},Ad=new Map});async function Qm(){return te=await(await fetch("data/words.json")).json(),te.cable=Object.fromEntries(te.cables.map(n=>[n.spec.Id,n])),te.item=Object.fromEntries(te.equipment.map(n=>[n.Id,n])),te.entry=Object.fromEntries(te.entries.map(n=>[n.Id,n])),te.fault=Object.fromEntries(te.faults.map(n=>[n.Id,n])),te.order=te.groups.flatMap(n=>n.Ids),te}function oa(n){return ah.has(n)||ah.set(n,VS(n).catch(e=>{throw ah.delete(n),e})),ah.get(n)}async function VS(n){let e=await fetch(`data/${n}.bin`);if(!e.ok)throw new Error(`${n}: ${e.status}`);let t=await e.arrayBuffer(),i=new Uint8Array(t);i[0]===31&&i[1]===139&&(t=await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());let s=new DataView(t).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,s))),a=4+s,o=r.meshes.map(c=>{let h=c.v,d=new Float32Array(h*3),u=new Int8Array(h*3),g=new Uint16Array(t,a+c.p,h*3),p=new Int8Array(t,a+c.n,h*3);for(let f=0;f<3;f++)for(let m=0;m<h;m++)d[m*3+f]=c.lo[f]+c.size[f]*g[f*h+m]/65535,u[m*3+f]=p[f*h+m];let v=new Pn;if(v.setAttribute("position",new mn(d,3)),v.setAttribute("normal",new mn(u,3,!0)),c.t>=0){let f=new Float32Array(t,a+c.t,h*2),m=new Float32Array(h*2);for(let y=0;y<h;y++)m[y*2]=f[y],m[y*2+1]=f[h+y];v.setAttribute("uv",new mn(m,2))}return v.setIndex(new mn(c.w?new Uint32Array(t,a+c.x,c.i):new Uint16Array(t,a+c.x,c.i),1)),v.userData.kept=!0,v}),l=r.mats.map((c,h)=>c.flow?null:us(c,{map:c.map?Eo(c.map):null}));return{...r,geo:o,mats:l}}function hr(n,[e,t,i]){let s=new Ft(n.geo[e],n.mats[t]);return i&&(s.matrixAutoUpdate=!1,s.matrix.set(i[0],i[3],i[6],i[9],i[1],i[4],i[7],i[10],i[2],i[5],i[8],i[11],0,0,0,1)),s.castShadow=s.receiveShadow=!s.material?.userData.clear,s}var te,ah,$n,Wi,eg,Fs,yn=Nt(()=>{vn();Us();Cd();ah=new Map;$n=n=>new N(...n),Wi=([n,e])=>({at:$n(n),half:$n(e).multiplyScalar(.5)}),eg=n=>({at:n.getCenter(new N),half:n.getSize(new N).multiplyScalar(.5)}),Fs={get:n=>{try{return localStorage.getItem(n)||""}catch{return""}},set:(n,e)=>{try{localStorage.setItem(n,e)}catch{}}}});function lh(n){Id=n==="inspect"?"library":n,lt(K("app"),ng(),S("nav",{"aria-label":"Main"},tg.map(e=>ig(e))),S("button.find",{"data-k":"find","aria-label":"Search everything",onclick:Ro},Fe("search"),S("span",{},"Search"),S("kbd",{},"Ctrl K")),S("button.square.ghost.keysbtn",{"data-k":"keys","aria-label":"Keyboard shortcuts",title:"Keyboard shortcuts",onclick:uh},"?"),Ao())}function ch(n,e,...t){let i=K("dialog");return i.open&&i.close(),i.className=n,i.setAttribute("aria-label",e),i.replaceChildren(...t.flat(9).filter(Boolean)),i.showModal(),i}function HS(){ch("menu","Menu",S("div.titlerow",{},ng(),hh()),S("nav",{"aria-label":"Main"},S("a",{href:"#/","aria-current":Id==="home"?"page":null},Fe("home"),"Home"),tg.map(n=>ig(n,!0))),S("div.menufoot",{},S("button",{onclick:Ro},Fe("search"),"Search everything"),S("button",{onclick:Ld},"About this app"))),K("dialog").querySelectorAll("a").forEach(n=>{n.onclick=()=>K("dialog").close()})}function Ld(){ch("about","About Network Anatomy",S("div.titlerow",{},S("div.brand",{},oh(),S("h1",{},"Network Anatomy")),hh()),S("p.lead1",{},"Application created by James Procter \xA9 2026"),S("p",{},te.disclaimer),S("p.small",{},"The 3D models and descriptions were made for this app from publicly available information; no manufacturer\u2019s drawings, models, images or marks are reproduced. It describes equipment so it can be recognised; it isn\u2019t a working procedure."),S("p.small",{},"Set in Inter (SIL Open Font License 1.1) and Roboto Mono (Apache License 2.0). Drawn with three.js (MIT licence)."))}function uh(){ch("shortcuts","Keyboard shortcuts",S("div.titlerow",{},S("h1",{},"Keyboard shortcuts"),hh()),S("p.small",{},"With a mouse: drag to turn, right-drag to move, wheel to zoom. By touch: drag to turn, pinch to zoom, two fingers to move."),S("div.keygrid",{},GS.map(([n,e])=>S("div",{},S("h2",{},n),S("dl",{},e.map(([t,i])=>[S("dt",{},t.split("  ").map(s=>S("kbd",{},s))),S("dd",{},i)]))))))}function WS(){if(To)return To;let n=e=>(te.cable[e]?.spec??te.item[e]).Name;To=[...te.order.map(e=>({name:Un(e),kind:Xi(e).Name,to:nn(e),img:e,more:n(e)+" "+te.entry[e].Words})),...Object.keys(Os).map(e=>({name:Os[e][0],kind:"Guide",to:nn(e),ic:Os[e][1],more:{"@earthing":"pme tn-s tn-c-s tt earth pen","@electricity":"voltage current phases fault level thermal","@learn":"lessons quiz"}[e]||""})),...te.tour.map((e,t)=>({name:e.Title,kind:"Supply journey",to:"#/tour/"+t,ic:"Service",more:e.Voltage})),...te.faults.map(e=>({name:e.Name||e.Short,kind:"Fault lab",to:"#/faults/"+e.Id,ic:"tools",more:e.Short})),...te.lessons.map(e=>({name:e.Name,kind:"Lesson",to:"#/learn/"+e.Id,ic:"star",more:e.About}))];for(let e of To)e.n=Pd(e.name),e.t=Pd(`${e.name} ${e.kind} ${e.more}`);return To}function Ro(){let n=0,e=[],t=S("div.results",{id:"results",role:"listbox","aria-label":"Results"}),i=S("input",{type:"search",placeholder:"Search equipment, guides, faults and lessons","aria-label":"Search everything",role:"combobox","aria-expanded":!0,"aria-controls":"results",autocomplete:"off",spellcheck:!1,oninput:()=>{n=0,a()},onkeydown:r}),s=o=>{K("dialog").close(),wi(o.to)};function r(o){o.key==="ArrowDown"||o.key==="ArrowUp"?(o.preventDefault(),e.length&&(n=(n+(o.key==="ArrowDown"?1:-1)+e.length)%e.length,a())):o.key==="Enter"&&e[n]?(o.preventDefault(),s(e[n])):o.key==="Escape"&&(o.preventDefault(),K("dialog").close())}function a(){let o=Pd(i.value.trim()),l=o.split(/\s+/).filter(Boolean),c=WS();e=o?c.filter(h=>l.every(d=>h.t.includes(d))).map(h=>[h.n.startsWith(o)?0:l.every(d=>h.n.includes(d))?1:2,h]).sort((h,d)=>h[0]-d[0]).map(h=>h[1]).slice(0,30):XS.map(h=>c.find(d=>d.to===nn(h))),t.replaceChildren(...o?[]:[S("p.small",{},"Good places to start")],...e.map((h,d)=>S("button.result"+(d===n?".on":""),{role:"option",id:"r"+d,"aria-selected":d===n,tabindex:-1,onclick:()=>s(h),onpointermove:()=>{n!==d&&(n=d,a())}},h.img?S("img",{src:`img/${h.img}.webp`,alt:"",width:54,height:36}):S("span.noimg",{},Fe(h.ic)),S("span",{},h.name),S("small",{},h.kind)))),e.length||t.append(S("p.none",{},"Nothing matches. Try fewer or shorter words.")),i.setAttribute("aria-activedescendant",e.length?"r"+n:""),t.querySelector(".on")?.scrollIntoView({block:"nearest"})}ch("palette","Search everything",S("label.search",{},Fe("search"),i,hh()),t),a(),i.focus()}var tg,Id,oh,ng,ig,Ao,hh,GS,To,Pd,XS,Co=Nt(()=>{yn();ni();$i();tg=[["library","Equipment","Cable"],["tour","Supply journey","Service"],["earthing","Earthing","Earth"],["faults","Faults","tools"],["compare","Compare","measure"],["learn","Learning","star"],["electricity","How electricity works","Guide"]],Id="",oh=()=>{let n=document.createElementNS("http://www.w3.org/2000/svg","svg");return n.setAttribute("viewBox","0 0 32 32"),n.setAttribute("class","logo"),n.setAttribute("aria-hidden","true"),n.innerHTML='<circle cx="16" cy="16" r="13.6" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="16" cy="16" r="10" fill="none" stroke="var(--brand)" stroke-width="2.2" stroke-dasharray="2.6 1.59"/><path fill="var(--brand)" d="M15.1 15V8.7a7.3 7.3 0 0 0-5.9 3.9zM16.9 15V8.7a7.3 7.3 0 0 1 5.9 3.9zM16 16.7l-6.3 3.6a7.3 7.3 0 0 0 12.6 0z"/>',n},ng=()=>S("a.brand",{href:"#/","aria-label":"Network Anatomy: home"},oh(),S("span",{},"Network Anatomy")),ig=([n,e,t],i)=>S("a",{href:"#/"+n,"aria-current":Id===n?"page":null},i&&Fe(t),e);Ao=()=>S("button.square.menubtn",{"data-k":"menu","aria-label":"Menu",onclick:HS},Fe("menu"));document.getElementById("dialog").addEventListener("click",n=>{n.target===n.currentTarget&&n.currentTarget.close()});hh=()=>S("button.square.ghost",{"aria-label":"Close",onclick:()=>K("dialog").close()},Fe("clear"));GS=[["Move around",[["W A S D","Turn the model"],["Q  E","Zoom out, in"],["1  2  3  4","Corner, front, side, top"],["F  R","Fit to view, reset"],["O","Perspective or orthographic"],["V","Full screen"]]],["Take it apart",[["Space","Next step"],["Backspace","Put back"],["X","All apart, or together"],["P","Play"],["I  T  N","Isolate, see-through, hide"],["U","Show everything"]]],["Ways to look",[["5 \u2013 9","Realistic, annotated, exploded, blueprint, section"],["L","Labels"],["M","Scale and dimensions"],["H","Hide the panels"],["Tab","Next item"]]],["Go to",[["Ctrl K","Search everything"],["/","Filter the equipment list"],["J","Supply journey"],["K","Compare cables"],["Y  Z","Earthing, faults"],["G","Learning"],["Esc","Back"]]]];Pd=n=>n.toLowerCase().replaceAll("\xB2","2").replaceAll("\xD7","x");XS=["@tour","s7-spn","waveform-300-3c","gms","pmt","@earthing"];addEventListener("keydown",n=>{(n.ctrlKey||n.metaKey)&&n.key.toLowerCase()==="k"?(n.preventDefault(),K("dialog").open&&K("dialog").className==="palette"?K("dialog").close():Ro()):n.key==="?"&&!/^(INPUT|TEXTAREA)$/.test(n.target.tagName)&&!K("dialog").open&&(n.preventDefault(),uh())})});function S(n,e,...t){let[i,...s]=n.split("."),r=document.createElement(i||"div");s.length&&(r.className=s.join(" ")),i==="button"&&(r.type="button");for(let[a,o]of Object.entries(e||{}))o==null||o===!1||(a.startsWith("on")?r[a]=o:a==="style"?r.style.cssText=o:a==="html"?r.innerHTML=o:r.setAttribute(a,o===!0?"":o));return r.append(...t.flat(9).filter(a=>a!=null&&a!==!1)),r}function lt(n,...e){let t=[...n.querySelectorAll("[data-scroll]")].map(r=>[r.dataset.scroll,r.scrollTop]),i=n.contains(document.activeElement)?document.activeElement.dataset.k:null,s=n.scrollTop;n.replaceChildren(...e.flat(9).filter(r=>r));for(let[r,a]of t){let o=n.querySelector(`[data-scroll="${r}"]`);o&&(o.scrollTop=a)}n.scrollTop=s,i&&n.querySelector(`[data-k="${CSS.escape(i)}"]`)?.focus({preventScroll:!0})}function Fe(n,e=""){let t=rg[n]||rg.Cable,[i,s]=Array.isArray(t)?t:[t],r=document.createElementNS("http://www.w3.org/2000/svg","svg");return r.setAttribute("viewBox","0 0 24 24"),r.setAttribute("class","icon "+e),r.setAttribute("aria-hidden","true"),r.innerHTML=`<path d="${i}"/>${s?`<path class="solid" d="${s}"/>`:""}`,r}function ur(n,...e){let t=K("right"),i=t.dataset.id===n;t.dataset.id=n,lt(t,S("div.scroll.guide",{"data-scroll":"sheet",tabindex:-1},...e)),i||(t.firstChild.scrollTop=0)}var K,tt,ii,dh,Nd,Dd,sg,rg,Os,Un,Xi,Ud,Mn,fs,fh,ph,mh,nn,gh,qi,xh,Po,Fd,Ei,Io,ni=Nt(()=>{yn();Co();K=n=>document.getElementById(n);tt=(...n)=>n.map(e=>"M"+e.reduce((t,i,s)=>t+(s?s%2?" ":"L":"")+i,"")).join(""),ii=(n,e,t)=>`M${n-t} ${e}a${t} ${t} 0 1 0 ${t*2} 0a${t} ${t} 0 1 0 ${-t*2} 0`,dh=tt([12,3,20,7.5,20,16.5,12,21,4,16.5,4,7.5,12,3],[4,7.5,12,12,20,7.5],[12,12,12,21]),Nd=ii(10.5,10.5,6.5)+tt([15.4,15.4,20.5,20.5]),Dd="M"+Array.from({length:10},(n,e)=>{let t=(-90+e*36)*Math.PI/180,i=e%2?4:9;return`${(12+i*Math.cos(t)).toFixed(2)} ${(12.6+i*Math.sin(t)).toFixed(2)}`}).join("L")+"Z",sg="M2.5 12C6.5 3.6 17.5 3.6 21.5 12C17.5 20.4 6.5 20.4 2.5 12Z"+ii(12,12,2.8),rg={menu:tt([4,7,20,7],[4,12,20,12],[4,17,20,17]),home:tt([3.5,11.5,12,4,20.5,11.5],[6,9.8,6,20,18,20,18,9.8]),panels:tt([3,5,21,5,21,19,3,19,3,5],[8.5,5,8.5,19],[15.5,5,15.5,19]),zoomIn:Nd+tt([7.5,10.5,13.5,10.5],[10.5,7.5,10.5,13.5]),zoomOut:Nd+tt([7.5,10.5,13.5,10.5]),search:Nd,fit:tt([4,9,4,4,9,4],[15,4,20,4,20,9],[20,15,20,20,15,20],[9,20,4,20,4,15],[9,9,15,9,15,15,9,15,9,9]),reset:"M6.25 7.68A7.5 7.5 0 1 1 6.5 17.6"+tt([5.5,3.2,6.2,7.8,10.8,7.4]),corner:dh,front:[dh,"M4 7.5L12 12V21L4 16.5Z"],side:[dh,"M20 7.5L12 12V21L20 16.5Z"],top:[dh,"M12 3L20 7.5L12 12L4 7.5Z"],persp:tt([3,4,20,8,20,16,3,20,3,4],[9,5.4,9,18.6],[15,6.8,15,17.2],[3,12,20,12]),ortho:tt([4,4,20,4,20,20,4,20,4,4],[9.3,4,9.3,20],[14.6,4,14.6,20],[4,9.3,20,9.3],[4,14.6,20,14.6]),labels:[tt([10,5,21,5,21,12,10,12,10,5],[10,8.5,4,18.5],[13,8.5,18,8.5]),ii(4,19,2)],measure:tt([2.5,8,21.5,8,21.5,16,2.5,16,2.5,8],[6.3,8,6.3,11.5],[10.1,8,10.1,13],[13.9,8,13.9,11.5],[17.7,8,17.7,13]),explode:tt([9.5,9.5,14.5,9.5,14.5,14.5,9.5,14.5,9.5,9.5],[7,7,3,3],[3,6.5,3,3,6.5,3],[17,7,21,3],[17.5,3,21,3,21,6.5],[7,17,3,21],[3,17.5,3,21,6.5,21],[17,17,21,21],[17.5,21,21,21,21,17.5]),blueprint:tt([3,5,21,5,21,19,3,19,3,5],[3,9.7,21,9.7],[3,14.3,21,14.3],[9,5,9,19],[15,5,15,19]),expand:tt([14,4,20,4,20,10],[20,4,13.5,10.5],[10,20,4,20,4,14],[4,20,10.5,13.5]),shrink:tt([20,10,14,10,14,4],[14,10,20.5,3.5],[4,14,10,14,10,20],[10,14,3.5,20.5]),tools:[tt([4,7,20,7],[4,12,20,12],[4,17,20,17]),ii(9,7,2.4)+ii(15,12,2.4)+ii(8,17,2.4)],clear:tt([6,6,18,18],[18,6,6,18]),open:tt([6,9,12,15,18,9]),shut:tt([9,6,15,12,9,18]),back:tt([15,6,9,12,15,18]),star:Dd,starOn:[Dd,Dd],clock:ii(12,12,8.5)+tt([12,7,12,12,15.5,14]),Substation:ii(9,12,5.2)+ii(15,12,5.2)+tt([1,12,3.8,12],[20.2,12,23,12]),Cable:[ii(16,12,5.2)+tt([16,6.8,3,6.8,3,17.2,16,17.2]),ii(16,12,2.2)],Pole:tt([12,3,12,21],[5,7,19,7],[6,4.5,6,7],[18,4.5,18,7],[12,11,7.5,7],[12,11,16.5,7]),Joint:tt([2,12,7,12],[17,12,22,12],[7,8,17,8,17,16,7,16,7,8],[12,16,12,21]),Service:tt([3,11.5,12,4,21,11.5],[5.5,10,5.5,20,18.5,20,18.5,10],[10,20,10,14,14,14,14,20]),CutOut:tt([6.5,8,17.5,8,17.5,16,6.5,16,6.5,8],[2,12,22,12]),Board:tt([4,4,20,4,20,20,4,20,4,4],[8,8,8,11],[12,8,12,11],[16,8,16,11],[8,14,8,17],[12,14,12,17],[16,14,16,17]),Earth:tt([12,3,12,12],[5,12,19,12],[7.5,16,16.5,16],[10,20,14,20]),Guide:tt([12,6,9,4.5,3,4.5,3,18.5,9,18.5,12,20,15,18.5,21,18.5,21,4.5,15,4.5,12,6],[12,6,12,20]),isolate:[tt([4,8,4,4,8,4],[16,4,20,4,20,8],[20,16,20,20,16,20],[8,20,4,20,4,16]),ii(12,12,3.6)],ghost:tt([9,3.5,20.5,3.5,20.5,15],[3.5,9,15,9,15,20.5,3.5,20.5,3.5,9],[9,3.5,9,6],[18,15,20.5,15],[9,12,9,15,12,15]),eye:sg,hidden:sg+tt([4.5,20,19.5,4]),play:[tt([7,4,19,12,7,20,7,4]),"M7 4L19 12L7 20Z"],pause:tt([8,5,8,19],[16,5,16,19])};Os={"@learn":["Learning mode","star"],"@tour":["The supply journey in 3D","Service"],"@earthing":["Earthing lab","Earth"],"@faults":["Fault lab","tools"],"@compare":["Compare cables","Cable"],"@electricity":["How electricity works","Guide"]},Un=n=>Os[n]?.[0]??(te.cable[n]?.spec??te.item[n]).Short,Xi=n=>te.groups.find(e=>e.Ids.includes(n)),Ud=n=>Os[n]?.[1]??Xi(n)?.Kind??"Cable",Mn=n=>!n||n.length>1&&n[1]===n[1].toUpperCase()&&/\S/.test(n[1])&&n[1]!==n[1].toLowerCase()?n:n[0].toLowerCase()+n.slice(1),fs=(n,e=1)=>(+n.toFixed(e)).toString(),fh=n=>"#"+(n>>>0).toString(16).padStart(6,"0").slice(-6),ph=n=>`rgb(${n.map(e=>Math.round(Math.min(1,e)*255)).join(",")})`,mh=n=>n.map(e=>S("a.feature",{href:nn(e)},Fe(Ud(e)),S("span",{},Un(e)),Fe("shut","end"))),nn=n=>"#/"+n.replace("@",""),gh=(n,e,t,i="")=>S("div.chips"+i,{role:"group"},n.map((s,r)=>S("button.chip"+(r===e?".on":""),{"aria-pressed":r===e,"data-k":"c"+s,onclick:()=>t(r)},s))),qi=(n,e,t="")=>S("div.card"+t,{},n&&S("h3",{},n),S("p",{},e)),xh=(n,e)=>[S("h3.sec",{},n),S("ul",{},e.map(t=>S("li",{},t)))],Po=(n,e,t,i,s)=>S("div.pick"+(i?".on":""),{},S("button",{"aria-expanded":i,"data-k":"p"+e,onclick:s},n&&S("b.mark",{},n),S("span",{},e),Fe(i?"open":"shut","end")),i&&t&&S("p",{},t)),Fd=n=>S("span.stars",{role:"img","aria-label":`${n} of 3 stars`},[0,1,2].map(e=>Fe(e<n?"starOn":"star",e<n?"gold":""))),Ei=(n,e,t,i,s)=>lt(K("head"),Ao(),S("h1",{},n),e&&S("div.tabs",{role:"group","aria-label":n},e.map((r,a)=>S("button.chip"+(a===t?".on":""),{"aria-pressed":a===t,"data-k":"tab"+a,onclick:()=>i(a)},r))),S("button.close",{"data-k":"close",onclick:s},Fe("clear"),"Close"));Io=n=>({all:()=>Fs.get(n).split(",").filter(e=>e&&te.entry[e]),put:e=>Fs.set(n,e.join(","))})});var kd,_h,ag,Od,$S,og,ks,vh=Nt(()=>{vn();yn();Us();kd=n=>Math.min(1,Math.max(0,n)),_h=n=>(n=kd(n),n*n*(3-2*n)),ag=n=>new Rn(...n),Od=new N,$S=new Rn,og=new xn,ks=class n{static async make(e){return new n(e,await oa("kit-"+e))}constructor(e,t){this.id=e,this.root=new $t,this.steps=t.steps,this.count=t.steps.length,this.apart=-1,this.lit=null,this.opened=!1,this.unit=Wi(t.unit),this.frame=Wi(t.frame),this.foot=t.foot,this.parts=t.parts.map(s=>{let r=new $t,a=s.draw.map(o=>hr(t,o));a.length&&r.add(...a);for(let o of a)o.userData.base=o.material;return s.scale&&r.scale.set(...s.scale),this.root.add(r),{...s,g:r,meshes:a,home:$n(s.home),away:s.away&&$n(s.away),exit:$n(s.exit||[0,0,0]),rot:s.rot?ag(s.rot):new Rn,swing:s.swing&&ag(s.swing),delay:s.delay||0,spin:(s.spin||0)*Math.PI/180,look:"shown",pos:new N,axis:s.exit?$n(s.exit).normalize():new N(0,0,1),bulk:Math.cbrt(s.box[1][0]*s.box[1][1]*s.box[1][2])}});let i=new Map;this.parts.forEach((s,r)=>{s.meshes.length&&(i.has(s.group)?i.get(s.group).n++:i.set(s.group,{i:r,n:1}))}),this.leaders=[...i.values()].sort((s,r)=>(this.parts[s.i].step||99)-(this.parts[r.i].step||99)).map((s,r)=>({...s,number:r+1})),this.setApart(0)}groupCount(e){return this.parts.filter(t=>t.group===e).length}setApart(e){if(e=Math.min(this.count,Math.max(0,e)),e!==this.apart){this.apart=e;for(let t of this.parts)this.place(t);this.show(),this.root.updateMatrixWorld(!0)}}place(e){let t=e.step?kd((kd(this.apart-(e.step-1))-e.delay)/Math.max(.05,1-e.delay)):0;if(e.pos.copy(e.home),e.parent>=0){let r=this.parts[e.parent];e.pos.add(r.pos).sub(r.home)}let i=r=>$S.setFromAxisAngle(e.axis,r).multiply(e.rot),s=e.exit.lengthSq()>0;if(e.g.quaternion.copy(e.rot),e.motion==="Near")e.pos.addScaledVector(e.exit,_h(t)),e.g.quaternion.copy(i(e.spin*t));else if(e.motion==="Swing")e.g.quaternion.slerpQuaternions(e.rot,e.swing,_h(t));else if(e.motion==="Tray"&&t>0)if(s&&t<.35){let r=_h(t/.35);e.pos.addScaledVector(e.exit,r),e.g.quaternion.copy(i(e.spin*r))}else{let r=s?(t-.35)/.65:t;e.pos.add(e.exit).lerp(e.away,_h(r)),e.g.quaternion.copy(i(e.spin))}e.g.position.copy(e.pos)}visible(e){return e.look!=="hidden"&&!this.cutAway(e)&&(this.opened||bo()||Math.round(this.apart)>=e.from)}cutAway(e){if(!bo()||!e.meshes.length)return!1;let t=this.bounds(e),i=ds.normal,s=t.getSize(Od).multiplyScalar(.5),r=Math.abs(s.x*i.x)+Math.abs(s.y*i.y)+Math.abs(s.z*i.z);return ds.distanceToPoint(t.getCenter(Od))+r<0}bounds(e,t=new xn){t.makeEmpty();for(let i of e.meshes)i.geometry.boundingBox||i.geometry.computeBoundingBox(),t.union(og.copy(i.geometry.boundingBox).applyMatrix4(i.matrixWorld));return t}boundsOf(e){let t=new xn;for(let i of this.parts)i.group===e&&i.meshes.length&&t.union(this.bounds(i));return t}boundsNow(){let e=new xn;for(let t of this.parts)t.look!=="hidden"&&t.meshes.length&&e.union(this.bounds(t));return e}show(){for(let e of this.parts)for(let t of e.meshes)t.visible=e.look!=="hidden",t.material=sh(t.userData.base,e.look,this.lit!==null&&e.group===this.lit),t.layers.set(t.material.userData.ghost||t.material.userData.clear?1:0),t.castShadow=e.look==="shown"&&!t.material.userData.clear}setLook(e,t){for(let i of this.parts)i.group===e&&(i.look=t);this.opened=this.parts.some(i=>i.look!=="shown"),this.show()}light(e){e!==this.lit&&(this.lit=e,this.show())}centre(e){let t=this.bounds(this.parts[e]),i=t.isEmpty()?this.parts[e].g.getWorldPosition(new N):t.getCenter(new N);if(bo()){let s=ds.distanceToPoint(i);s<0&&i.addScaledVector(ds.normal,-s)}return i}pick(e){let t=[];if(this.parts.forEach((r,a)=>{if(this.visible(r))for(let o of r.meshes){let l=og.copy(o.geometry.boundingBox||(o.geometry.computeBoundingBox(),o.geometry.boundingBox)).applyMatrix4(o.matrixWorld);if(e.ray.intersectsBox(l)){for(let c of e.intersectObject(o,!1))if(!bo()||ds.distanceToPoint(c.point)>=-1e-5){let h=l.getSize(Od);t.push({i:a,d:c.distance,size:h.x*h.y*h.z,ghost:r.look==="ghost"});break}}}}),!t.length)return-1;let i=t.some(r=>!r.ghost)?t.filter(r=>!r.ghost):t,s=Math.min(...i.map(r=>r.d));return i.filter(r=>r.d<=s+.03).sort((r,a)=>r.size-a.size)[0].i}isOff(e){let t=this.parts[e].step;return t>0&&t<=Math.round(this.apart)}dispose(){this.root.removeFromParent()}}});function cg(n,e,t,i,s,r){let a=e.length,o=e[0].length,l=n.size;for(let c=0;c<a;c++){let h=t+(i-t)*c/(a-1),d=e[c],u=ug(d);for(let g=0;g<o;g++){let p=d[(g-1+o-1)%(o-1)],v=d[(g+1)%(o-1)],f=v[1]-p[1],m=p[0]-v[0],y=Math.hypot(f,m)||1;f/=y,m/=y,f*(d[g][0]-u[0])+m*(d[g][1]-u[1])<0===r&&(f=-f,m=-m),n.add(Ti(h,d[g]),[0,f,m],[g/(o-1),h/s])}}for(let c=0;c<a-1;c++)for(let h=0;h<o-1;h++){let d=l+c*o+h,u=d+o,g=[0,n.n[d*3+1],n.n[d*3+2]];n.tri(d,d+1,u+1,g),n.tri(d,u+1,u,g)}}function hg(n,e,t,i,s){let r=e.length,a=[s,0,0],o=n.size+(t?0:1);t||n.add(Ti(i,ug(e)),a,No);for(let c of e)n.add(Ti(i,c),a,No);if(!t){for(let c=0;c<r-1;c++)n.tri(o-1,o+c,o+c+1,a);return}let l=n.size;for(let c of t)n.add(Ti(i,c),a,No);for(let c=0;c<r-1;c++)n.tri(o+c,o+c+1,l+c+1,a),n.tri(o+c,l+c+1,l+c,a)}function Bs(n,e,t,i,s,r,a){if(s-i<1e-5)return;r=Math.max(2,r);let o=h=>i+(s-i)*h/(r-1),l=Array.from({length:r},(h,d)=>e(o(d))),c=t&&Array.from({length:r},(h,d)=>t(o(d)));cg(n,l,i,s,a,!0),c&&cg(n,c,i,s,a,!1),hg(n,l[r-1],c?.[r-1],s,-1),hg(n,l[0],c?.[0],i,1)}function Lo(n,e,t,i,s,r){if(e.length<2)return;let a=n.size,o=(u,g)=>[u[0]-g[0],u[1]-g[1],u[2]-g[2]],l=ca(o(e[1],e[0])),c=Math.abs(l[1])>.9?[0,0,1]:[0,1,0],h=ca(Bd(Bd(l,c),l));e.forEach((u,g)=>{let p=ca(o(e[Math.min(g+1,e.length-1)],e[Math.max(g-1,0)])),v=qS(h,p);h=ca([h[0]-p[0]*v,h[1]-p[1]*v,h[2]-p[2]*v]);let f=Bd(p,h),m=r&&r(-u[0]);for(let y=0;y<=i;y++){let C=Sn*y/i,w=Math.cos(C),R=Math.sin(C),E=[h[0]*w+f[0]*R,h[1]*w+f[1]*R,h[2]*w+f[2]*R],_=0;if(m){let T=u[1]-m[0],D=u[2]-m[1],P=Math.hypot(T,D),O=P<1e-5?1:(E[1]*T+E[2]*D)/P;_=.8*(1-Vd((O+.25)/1.05))}n.add([u[0]+E[0]*t,u[1]+E[1]*t,u[2]+E[2]*t],E,[y/i,-u[0]/s],_)}});let d=i+1;for(let u=0;u<e.length-1;u++)for(let g=0;g<i;g++){let p=a+u*d+g,v=p+d,f=n.n.slice(p*3,p*3+3);n.tri(p,p+1,v+1,f),n.tri(p,v+1,v,f)}for(let u of[!1,!0]){let g=u?e.length-1:0,p=ca(u?o(e[g],e[g-1]):o(e[0],e[1])),v=n.size;n.add(e[g],p,No);for(let f=0;f<=i;f++)n.add(n.p.slice((a+g*d+f)*3,(a+g*d+f)*3+3),p,No);for(let f=0;f<i;f++)n.tri(v,v+1+f,v+2+f,p)}}var gt,Sn,yh,Vd,Fn,lg,No,ca,Bd,qS,Hd,Ti,ug,la,dr,zd,YS,si,Do=Nt(()=>{vn();Us();Cd();yn();gt=.001,Sn=Math.PI*2,yh=n=>Math.min(1,Math.max(0,n)),Vd=n=>(n=yh(n),n*n*(3-2*n)),Fn=n=>[-Math.cos(n),Math.sin(n)],lg=n=>Math.atan2(n[1],-n[0]),No=[.25,.02],ca=n=>{let e=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/e,n[1]/e,n[2]/e]},Bd=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],qS=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],Hd=class{p=[];n=[];t=[];c=[];i=[];get size(){return this.p.length/3}add(e,t,i,s=0){this.p.push(e[0],e[1],e[2]),this.n.push(t[0],t[1],t[2]),this.t.push(i[0],i[1]);let r=1-s;this.c.push(r,r,r)}tri(e,t,i,s){let r=this.p,a=e*3,o=t*3,l=i*3,c=r[o]-r[a],h=r[o+1]-r[a+1],d=r[o+2]-r[a+2],u=r[l]-r[a],g=r[l+1]-r[a+1],p=r[l+2]-r[a+2];(h*p-d*g)*s[0]+(d*u-c*p)*s[1]+(c*g-h*u)*s[2]>=0?this.i.push(e,t,i):this.i.push(e,i,t)}geometry(){let e=new Pn;return e.setAttribute("position",new Ht(this.p,3)),e.setAttribute("normal",new Ht(this.n,3)),e.setAttribute("uv",new Ht(this.t,2)),e.setAttribute("color",new Ht(this.c,3)),e.setIndex(this.i),e}},Ti=(n,e)=>[-n,e[0],e[1]],ug=n=>{let e=0,t=0,i=n.length-1;for(let s=0;s<i;s++)e+=n[s][0],t+=n[s][1];return[e/i,t/i]},la=(n,e,t,i=0)=>Array.from({length:t+1},(s,r)=>{let a=Fn(Sn*r/t+i);return[n[0]+a[0]*e,n[1]+a[1]*e]}),dr=[0,0];zd=new Map,YS=n=>{let e=JSON.stringify(n);return zd.has(e)||zd.set(e,us(n,{map:n.map&&Eo(n.map),occ:!0})),zd.get(e)},si=class n{constructor(e,t=.95,i){let s=te.cable[e],r=s.spec;Object.assign(this,{id:e,spec:r,data:s,length:t,R:s.outerR*gt,n:r.Layers.length,cores:Math.max(1,r.Cores),root:new $t,peel:-1,exploded:!1,spread:0,lit:-1,polys:new Map,rings:new Map}),this.step=i??Math.min(Math.min(.06,Math.max(.022,this.R*3.4)),.5/Math.max(1,this.n-1)),this.piece=Math.max(.012,this.R*1.7),this.gap=this.piece*.62,this.explodedLength=this.n*this.piece+(this.n-1)*this.gap,this.layers=r.Layers.map((l,c)=>{let h=new $t;this.root.add(h);let d=s.finishes[c].map(YS),u=d.map(g=>{let p=new Ft(new Pn,g);return p.castShadow=p.receiveShadow=!0,h.add(p),p});return{l,i:c,g:h,mats:d,meshes:u,look:"shown",key:"",tile:s.finishes[c][0].map?Eo(s.finishes[c][0].map).tile:.1}});let a=this.R*1.05+8e-4,o=this.cap=new Ft(new to(a,a,.03,48).rotateZ(Math.PI/2),us(s.cap));o.position.x=t-.012,o.castShadow=o.receiveShadow=!0,this.root.add(o),this.setPeel(0)}beta(e){return Math.PI+Sn*e/this.cores+(this.spec.Cores===4?Math.PI/4:0)}twist(e){let t=this.spec;return!t.Sector&&t.Cores>1&&t.CoreLay>0?Sn*e/t.CoreLay:0}centre(e,t){if(this.spec.Sector)return this.centroid(e);if(this.spec.Cores<2)return dr;let i=Fn(this.beta(e)+this.twist(t)),s=this.data.coreRing*gt;return[i[0]*s,i[1]*s]}poly(e){if(this.polys.has(e))return this.polys.get(e);let t=this.data.sectorApex*gt,i=(this.spec.ConductorR-this.spec.CornerR)*gt,s=this.beta(e),r=Math.PI/this.spec.Cores,a=Fn(s),o=[a[0]*t,a[1]*t],l=u=>{let g=Fn(s+u*r),p=o[0]*g[0]+o[1]*g[1],v=-p+Math.sqrt(Math.max(0,p*p-(t*t-i*i)));return[o[0]+g[0]*v,o[1]+g[1]*v]},c=lg(l(-1)),h=lg(l(1));for(;h<c;)h+=Sn;let d=[o];for(let u=0;u<=14;u++){let g=Fn(c+(h-c)*u/14);d.push([g[0]*i,g[1]*i])}return this.polys.set(e,d),d}centroid(e){let t=this.poly(e);return[t.reduce((i,s)=>i+s[0],0)/t.length,t.reduce((i,s)=>i+s[1],0)/t.length]}static away(e,t){let i=!0,s=!0,r=1e9;for(let a=0;a<t.length;a++){let o=t[a],l=t[(a+1)%t.length],c=l[0]-o[0],h=l[1]-o[1],d=e[0]-o[0],u=e[1]-o[1],g=c*u-h*d;g>0&&(s=!1),g<0&&(i=!1);let p=yh((d*c+u*h)/Math.max(1e-12,c*c+h*h));r=Math.min(r,Math.hypot(o[0]+c*p-e[0],o[1]+h*p-e[1]))}return i||s?0:r}ring(e,t,i){let s=`${e} ${t.toFixed(3)} ${i}`;if(this.rings.has(s))return this.rings.get(s);let r=this.poly(e),a=this.centroid(e),o=t*gt,l=Array.from({length:i+1},(c,h)=>{let d=Fn(Sn*h/i),u=0,g=this.spec.ConductorR*gt*2+o;for(let p=0;p<22;p++){let v=(u+g)/2;n.away([a[0]+d[0]*v,a[1]+d[1]*v],r)<o?u=v:g=v}return[a[0]+d[0]*u,a[1]+d[1]*u]});return this.rings.set(s,l),l}stations(e,t,i){return Math.min(400,Math.max(2,Math.ceil((t-e)/i)+1))}shape(e,t,i,s){let{l:r,tile:a}=e,o=e.mats.map(()=>new Hd),l=this.spec,c=this.cores,h=l.Sector?72:40,d=!l.Sector&&c>1&&l.CoreLay>0;if(r.Kind==="Wires"||r.Kind==="WaveWires")if(r.PerCore)for(let u=0;u<c;u++)this.wires(o,r,u,t,i);else this.wires(o,r,-1,t,i);else if(r.Kind==="Conductor")for(let u=0;u<c;u++){let g=o[Math.min(u,o.length-1)];if(l.Sector){let p=this.ring(u,l.CornerR,h);Bs(g,()=>p,null,t,i,2,a)}else l.Strands>0?this.strands(g,u,t,i,a):Bs(g,p=>la(this.centre(u,p),l.ConductorR*gt,h),null,t,i,d?this.stations(t,i,.01):2,a)}else if(r.Kind==="Filler")if(this.exploded)this.fillerPiece(o[0],r.To*gt,t,i,a);else{let u=this.data.coreEnvelope,g=(l.Cores>1&&u>r.To-.2?u-.2:r.To)*gt;Bs(o[0],()=>la(dr,g,96),null,t,i-6e-4,2,a)}else this.annulus(o,r,t,i,a,d,s,h);return o}fillerPiece(e,t,i,s,r){let l=this.spec,c=this.cores,h=this.data.coreBuild,d=l.Sector&&Array.from({length:c},(f,m)=>this.poly(m)),u=f=>{for(let m=0;m<c;m++)if(l.Sector?n.away(f,d[m])<(l.CornerR+h)*gt:Math.hypot(f[0]-this.centre(m,0)[0],f[1]-this.centre(m,0)[1])<(l.ConductorR+h)*gt)return!0;return!1},g=[],p=[];for(let f=0;f<360;f++){let m=Fn(Sn*f/360),y=E=>[m[0]*E,m[1]*E],C=(E,_,T)=>{for(let D=0;D<14;D++){let P=(E+_)/2;u(y(P))===T?E=P:_=P}return(E+_)/2},w=-1,R=-1;for(let E=0;E<=60;E++)u(y(t*E/60))&&(w<0&&(w=E),R=E);if(w<0){g.push(t*.55),p.push(t*.55);continue}g.push(w===0?0:C(t*(w-1)/60,t*w/60,!1)),p.push(R===60?t:C(t*R/60,t*(R+1)/60,!0))}g.push(g[0]),p.push(p[0]);let v=(f,m)=>Array.from({length:361},(y,C)=>{let w=Fn(Sn*C/360+this.twist(m)),R=f?f[C]:t;return[w[0]*R,w[1]*R]});Bs(e,f=>v(null,f),f=>v(p,f),i,s,6,r),c>1&&Bs(e,f=>v(g,f),null,i,s,6,r)}annulus(e,t,i,s,r,a,o,l){let c=t.Kind==="Paper"?Math.max(1,t.Plies):1,h=t.Kind==="Corrugated",d=e[e.length-1],u=this.cores,g=this.spec;for(let p=0;p<c;p++){let v=(t.To-t.From)/c,f=t.To-p*v,m=f-v,y=s+(c>1&&o?p/c*this.step*.8:0);if(t.PerCore)for(let C=0;C<u;C++){let w=e[t.CoreColours?Math.min(C,e.length-1):0];t.Kind==="Tape"&&t.CoreColours?(this.core(w,C,m,m+v*.35,i,y,r,a,l),this.core(d,C,m+v*.35,f,i,y-(o?.004:0),r,a,l)):this.core(w,C,m,f,i,y,r,a,l)}else{let C=w=>h?.0011*Math.sin(Sn*w/.009):0;Bs(e[0],w=>la(dr,f*gt+C(w),96),w=>la(dr,m*gt+C(w),96),i,y,h?this.stations(i,y,.0015):2,r)}}if(t.Kind==="SteelTape"&&e.length>1)for(let p=0;p<4;p++){let v=[],f=t.To*gt+2e-4;for(let m=i;m<=s;m+=.004){let y=Fn(p*Math.PI/2+Sn*m/Math.max(.02,t.Lay));v.push(Ti(m,[y[0]*f,y[1]*f]))}Lo(d,v,35e-5,4,.1)}if(t.Ribs)for(let p=0;p<u;p++)for(let v=0;v<t.Ribs[p];v++){let f=(g.ConductorR+t.To)*gt,m=C=>{let w=this.centre(p,C),R=Fn(this.beta(p)+this.twist(C)+(v-(t.Ribs[p]-1)/2)*.32);return Ti(C,[w[0]+R[0]*f,w[1]+R[1]*f])},y=[];for(let C=i;C<s-1e-6;C+=.01)y.push(m(C));y.push(m(s)),Lo(e[Math.min(p,e.length-1)],y,6e-4,6,.1)}}core(e,t,i,s,r,a,o,l,c){let h=this.spec;if(h.Sector){let g=this.ring(t,h.CornerR+s,c),p=this.ring(t,h.CornerR+i,c);Bs(e,()=>g,()=>p,r,a,2,o);return}let d=(h.ConductorR+i)*gt,u=(h.ConductorR+s)*gt;Bs(e,g=>la(this.centre(t,g),u,c,this.twist(g)),g=>la(this.centre(t,g),d,c,this.twist(g)),r,a,l?this.stations(r,a,.01):2,o)}strands(e,t,i,s,r){let a=0;for(;1+3*a*(a+1)<this.spec.Strands;)a++;let o=2*this.spec.ConductorR*gt/(2*a+1);for(let l=0;l<=a;l++)for(let c=0,h=l?6*l:1;c<h;c++){let d=(l%2?-1:1)*.16,u=Sn*c/h,g=[];for(let p=i;;p+=.008){let v=Math.min(p,s),f=this.centre(t,v),m=Fn(u+Sn*v/d+this.twist(v));if(g.push(Ti(v,l?[f[0]+m[0]*l*o,f[1]+m[1]*l*o]:f)),p>=s)break}Lo(e,g,o*.485,l?9:10,r,p=>this.centre(t,p))}}wires(e,t,i,s,r){let a=t.Kind==="WaveWires",o=i<0?0:this.spec.ConductorR*gt,l=t.Count+t.AltCount,c=t.AltCount?t.Count*t.WireD/(t.Count*t.WireD+t.AltCount*t.AltWireD):1;for(let h=0;h<l;h++){let d=h>=t.Count,u=d?t.AltWireD:t.WireD,g=o+(t.From+u/2)*gt,p=Sn*(d?c+(1-c)*(h-t.Count+.5)/t.AltCount:c*(h+.5)/Math.max(1,t.Count)),v=[];for(let f=s,m=a?.006:.008;;f+=m){let y=Math.min(f,r),C=i<0?dr:this.centre(i,y),w=p+(a?.42*Math.sin(Sn*y/.24):t.Lay?Sn*y/t.Lay:0);i>=0&&(w+=this.twist(y));let R=Fn(w);if(v.push(Ti(y,[C[0]+R[0]*g,C[1]+R[1]*g])),f>=r)break}if(Lo(e[d?1:0],v,u/2*gt*.97,u>1.3?12:9,.1,f=>i<0?dr:this.centre(i,f)),!d&&t.AltCount>0&&e.length>2){let f=v.length-1,m=ca([v[f][0]-v[f-1][0],v[f][1]-v[f-1][1],v[f][2]-v[f-1][2]]);v[f]=[v[f][0]+m[0]*8e-4,v[f][1]+m[1]*8e-4,v[f][2]+m[2]*8e-4],Lo(e[2],v,u/2*gt*.6,6,.1)}}}build(e,t,i,s){let r=`${t} ${i} ${s} ${this.exploded}`;e.key!==r&&(e.key=r,this.shape(e,t,i,s).forEach((a,o)=>{e.meshes[o].geometry.dispose(),e.meshes[o].geometry=a.geometry()}))}endOf(e){return-(this.n-1-e)*this.step*Vd(this.peel-e)}setPeel(e){e=Math.min(this.n-1,Math.max(0,e)),e!==this.peel&&(this.peel=e,this.exploded||this.layers.forEach(t=>this.strip(t)),this.root.updateMatrixWorld(!0))}strip(e){let t=yh(this.peel-e.i),i=(this.n-1-e.i)*this.step,s=t>0&&i>0;if(this.build(e,-this.length,s?-i:0,s),!(s&&t<1&&e.look!=="hidden")){e.off&&(e.off.visible=!1);return}e.off||(e.off=new $t,e.offMats=e.mats.map(Km),this.shape(e,-i,0,!1).forEach((o,l)=>{let c=new Ft(o.geometry(),e.mats[l]);c.receiveShadow=!0,e.off.add(c)}),this.root.add(e.off)),e.off.visible=!0,e.off.position.x=-Vd(t)*(i+this.R*1.5);let a=yh((t-.5)/.45);e.off.children.forEach((o,l)=>{let c=e.offMats[l];a>0||e.look==="ghost"?(c.uniforms.solid.value=e.look==="ghost"?0:1-a,c.uniforms.fade.value=1-a,o.material=c,o.layers.set(1)):(o.material=e.mats[l],o.layers.set(0))})}setExploded(e){if(e!==this.exploded){this.exploded=e,this.cap.visible=!e;for(let t of this.layers)t.off&&(t.off.visible=!1),e?this.build(t,-this.piece,0,!1):this.strip(t);this.setSpread(0)}}offset(e){return this.exploded?(this.n-1-e)*(this.piece+this.gap)*this.spread:0}setSpread(e){this.spread=e;for(let t of this.layers)t.g.position.x=this.offset(t.i);this.root.updateMatrixWorld(!0)}showLayers(){for(let e of this.layers)e.meshes.forEach((t,i)=>{t.visible=e.look!=="hidden",t.material=sh(e.mats[i],e.look,e.i===this.lit),t.layers.set(e.look==="ghost"?1:0),t.castShadow=e.look==="shown"})}setLook(e,t){this.layers[e].look=t,this.showLayers(),this.exploded||this.strip(this.layers[e])}light(e){e!==this.lit&&(this.lit=e,this.showLayers())}pick(e){let t=-1,i=1e9;for(let s of this.layers){if(s.look==="hidden")continue;let r=e.intersectObjects(s.meshes,!1)[0];r&&r.distance+(s.look==="ghost"?1e3:0)<i&&(i=r.distance+(s.look==="ghost"?1e3:0),t=s.i)}return t}outermost(e,t,i){let s=this.spec.Layers[e],r=this.spec,a=dr,o=-1e9;if(!s.PerCore)return[i[0]*s.To*gt,i[1]*s.To*gt];for(let l=0;l<this.cores;l++)for(let c of r.Sector?this.ring(l,r.CornerR+s.To,40):[(h=>[h[0]+i[0]*(r.ConductorR+(s.Kind==="Conductor"?0:s.To))*gt,h[1]+i[1]*(r.ConductorR+(s.Kind==="Conductor"?0:s.To))*gt])(this.centre(l,t))]){let h=c[0]*i[0]+c[1]*i[1];h>o&&(o=h,a=c)}return a}bared(e,t){let i=this.endOf(e),s=e===0?i-this.step*.8:i-Math.min(this.step*.5,Math.abs(i-this.endOf(e-1))*.5),r=Math.hypot(t.y,t.z)||1;return new N(...Ti(s,this.outermost(e,s,[t.y/r,t.z/r])))}onSurface(e,t){let i=this.exploded?0:this.endOf(e),s=this.exploded?-this.piece:e===0?i-this.step*.7:this.endOf(e-1);if(!this.exploded&&i-s<this.step*.3)return null;let r=(i+s)/2,a=Math.hypot(t.y,t.z)||1,o=new N(...Ti(r,this.outermost(e,r,[t.y/a,t.z/a])));return o.x+=this.offset(e),o}onFace(e){let t=this.spec.Layers[e],i=this.spec,s=(this.exploded?0:this.endOf(e))+5e-4,r=(t.From+t.To)/2,a=Math.PI*(.62+.26*e),o;if(t.PerCore)if(i.Sector)o=t.Kind==="Conductor"?this.centroid(0):this.ring(0,i.CornerR+r,72)[36];else{let c=this.centre(0,s);if(t.Kind==="Conductor")o=c;else{let h=Fn(i.Cores>1?this.beta(0)+this.twist(s)+(e%3-1)*.35:a),d=(i.ConductorR+r)*gt;o=[c[0]+h[0]*d,c[1]+h[1]*d]}}else{let c=this.data.coreEnvelope,h=(t.Kind==="Filler"?Math.max(0,c+(t.To-c)/2):r)*gt;t.Kind==="Filler"&&i.Cores>1&&(a=this.beta(0)+Math.PI/i.Cores);let d=Fn(a);o=[d[0]*h,d[1]*h]}let l=new N(...Ti(s,o));return l.x+=this.offset(e),l}dispose(){this.root.removeFromParent();for(let e of this.layers)e.meshes.forEach(t=>t.geometry.dispose()),e.off?.children.forEach(t=>t.geometry.dispose()),e.offMats?.forEach(t=>t.dispose());this.cap.geometry.dispose(),this.cap.material.dispose()}}});function ri(n,e){let t=n*Gd,i=e*Gd,s=Math.sin(t),r=Math.cos(t),a=Math.sin(i),o=Math.cos(i);return[new N(-r,0,-s),new N(-s*a,o,r*a),new N(-s*o,-a,r*o)]}function dn(n){xt!==n&&(xt?.leave?.(),xt=n,ib(),K("cover").replaceChildren(),Ai.style.visibility="",Zd(!1),G.ortho=!1,_t.showFloor(!0),bn.clear(),ua=null,ot())}function Yi(n,e,t=null){G.yaw=G.fitYaw=n,G.pitch=G.fitPitch=e,G.standard=t,G.zoom=1,G.pan.set(0,0,0),ot()}function Ri(n,e){Yi(n,e),gg=Wd}function ma(){G.zoom=1,G.pan.set(0,0,0),G.fitYaw=G.yaw,G.fitPitch=G.pitch,ot()}function ga(n){G.zoom=Math.min(3,Math.max(.05,G.zoom*n)),ot()}function Yn(n=12,e=1.12){Jd(),xg();let t=Ct.matches?0:1;rt.yaw=G.yaw+n*t,rt.pitch=G.pitch,rt.dist=sn.dist*(t?e:1),rt.pivot.copy(sn.pivot),rt.sx=sn.sx,rt.sy=sn.sy,ot()}function xg(){pr=xt.frame();let n=window.networkAnatomy.insets||xt.insets(),e=Math.max(50,G.w),t=Math.max(50,G.h),i=fr*Math.max(.2,e/t),s=-1+2*n.left/e,r=Math.max(s+.1,1-2*n.right/e),a=-1+2*n.foot/t,o=Math.max(a+.1,1-2*n.top/t),[l,c,h]=ri(G.fitYaw,G.fitPitch),d=pr.half,u=new N,g=-1e9,p=-1e9,v=-1e9,f=-1e9;for(let y=0;y<8;y++){u.set(y&1?d.x:-d.x,y&2?d.y:-d.y,y&4?d.z:-d.z);let C=u.dot(l),w=u.dot(c),R=G.ortho?0:u.dot(h);g=Math.max(g,C-r*i*R),p=Math.max(p,-C+s*i*R),v=Math.max(v,w-o*fr*R),f=Math.max(f,-w+a*fr*R)}let m=Math.max(.02,(g+p)/((r-s)*i),(v+f)/((o-a)*fr));sn.sx=(g-p-(s+r)*i*m)/2*G.zoom,sn.sy=(v-f-(a+o)*fr*m)/2*G.zoom,sn.dist=m*G.zoom,sn.pivot.copy(pr.at).add(G.pan)}function JS(n){let e=(d,u,g)=>Math.abs(d-u)<g,t=pr.half.length()||1,i=((G.yaw-rt.yaw)%360+540)%360-180,s=e(i,0,.01)&&e(rt.pitch,G.pitch,.01)&&e(rt.dist,sn.dist,sn.dist*1e-4)&&rt.pivot.distanceTo(sn.pivot)<t*1e-4&&e(rt.sx,sn.sx,t*1e-4)&&e(rt.sy,sn.sy,t*1e-4);(s||Ct.matches)&&(n=1),rt.yaw+=i*n,rt.pitch=Fo(rt.pitch,G.pitch,n),rt.dist=Fo(rt.dist,sn.dist,n),rt.pivot.lerp(sn.pivot,n),rt.sx=Fo(rt.sx,sn.sx,n),rt.sy=Fo(rt.sy,sn.sy,n);let[r,a,o]=ri(rt.yaw,rt.pitch),l=pr.half.length(),c=G.ortho?Math.max(rt.dist,l*3+.1):rt.dist,h=G.now;return h.position.copy(rt.pivot).addScaledVector(r,rt.sx).addScaledVector(a,rt.sy).addScaledVector(o,-c),h.quaternion.setFromRotationMatrix(new ft().makeBasis(r,a,o.clone().negate())),h.near=Math.min(.5,Math.max(.002,c*.03)),h.far=c+l*12+20+(xt.deep||0),G.ortho?(ps.top=rt.dist*fr,ps.bottom=-ps.top,ps.right=ps.top*G.w/G.h,ps.left=-ps.right):Yd.aspect=G.w/G.h,h.updateProjectionMatrix(),h.updateMatrixWorld(!0),_t.look.copy(rt.pivot),_t.update(rt.yaw,xt.shown?.()||pr,c,xt.ground?.()),!s}function Jd(){let n=Xd.clientWidth,e=Xd.clientHeight;!n||!e||n===G.w&&e===G.h&&Ot.getPixelRatio()===Math.min(devicePixelRatio,2)||(G.w=n,G.h=e,Ot.setPixelRatio(Math.min(devicePixelRatio,2)),Ot.setSize(n,e,!1),ot())}function _g(n){if(Wd+=n,Jd(),!xt||!G.w)return;let e=jS(n),t=xt.tick?.(n)||e,i=qn(un.print.value0??0,pa?1:0,Ct.matches?1:n*4);if(i!==(un.print.value0??0)&&(un.print.value0=i,un.print.value=dg(i),t=!0),ua&&xt.hover){let a=ua;ua=null,xt.hover(a.x,a.y)&&(t=!0)}if(!t&&!ha)return;let s=ha;if(ha=!1,xt.limit&&xt.limit(),xt.paint){xt.paint(n)&&(ha=!0);return}xg();let r=Fo(xt.slow||9,9,dg((Wd-gg-.5)/1.8));Ot.shadowMap.needsUpdate=s||t!=="flow",JS(1-Math.exp(-n*(bn.size||xt.quick?9:r)))&&(ha=!0),xt.flat||(Ot.info.reset(),_t.render(G.now,G.w,G.h)),tb(),xt.over?.(),nb()}function vg(n){requestAnimationFrame(vg);let e=Math.min(.05,(n-fg)/1e3||.016);fg=n,_g(e)}function $d(n,e){let t=Th(),[i,s]=ri(rt.yaw,rt.pitch),r=Math.max(.3,pr.half.length()*1.3);G.pan.addScaledVector(i,-n*t).addScaledVector(s,e*t).clampLength(0,r),ot()}function jS(n){if(!ko.size)return!1;let e=(...r)=>r.some(a=>ko.has(a))?1:0,t=e("d","ArrowRight")-e("a","ArrowLeft"),i=e("w","ArrowUp")-e("s","ArrowDown"),s=e("q","-")-e("e","=","+");return(t||i)&&(Kd?$d(t*300*n,-i*300*n):yg(-t*90*n,i*60*n,1)),s&&ga(Math.exp(s*1.2*n)),!0}function mr(n,e){return qd.setFromCamera(new Xe(n/G.w*2-1,1-e/G.h*2),G.now),qd}function Zi(n,e="600 13px Inter, sans-serif"){let t=e+n;return bh.has(t)||(pg.font=e,bh.set(t,pg.measureText(n).width)),bh.get(t)}function kt(n){Uo.copy(n).applyMatrix4(G.now.matrixWorldInverse);let e=Uo.z<0;return Uo.applyMatrix4(G.now.projectionMatrix),{x:(Uo.x+1)/2*G.w,y:(1-Uo.y)/2*G.h,front:e}}function tb(){jd=new Set,Qd="",Oo=""}function nb(){bg.innerHTML=`<path class="lead" d="${Qd}"/>${Oo}`;for(let[n,e]of fa)jd.has(n)||(e.remove(),fa.delete(n))}function ib(){for(let n of fa.values())n.remove();fa.clear(),bg.innerHTML=""}var ZS,dg,Fo,Gd,Ct,Te,qn,mg,fr,Ai,Ot,_t,Yd,ps,G,rt,sn,pr,pa,Zd,xt,ha,gg,Wd,ot,On,Th,Xd,fg,bn,ua,Mh,Sh,da,wh,Eh,wn,ai,yg,Mg,Sg,ko,KS,Kd,qd,bg,QS,fa,jd,Qd,Oo,pg,bh,Uo,eb,zs,at,ms,wg,gs=Nt(()=>{vn();Us();ni();ZS=n=>Math.min(1,Math.max(0,n)),dg=n=>(n=ZS(n),n*n*(3-2*n)),Fo=(n,e,t)=>n+(e-n)*t,Gd=Math.PI/180,Ct=matchMedia("(prefers-reduced-motion: reduce)"),Te=()=>innerWidth<1100||innerHeight<480,qn=(n,e,t)=>Math.abs(e-n)<=t?e:n+Math.sign(e-n)*t,mg=30,fr=Math.tan(mg/2*Gd),Ai=K("gl"),Ot=new Jc({canvas:Ai,antialias:!0,powerPreference:"high-performance"});Ot.toneMapping=oo;Ot.toneMappingExposure=.72;Ot.shadowMap.enabled=!0;Ot.shadowMap.type=rr;Ot.shadowMap.autoUpdate=!1;Ot.localClippingEnabled=!0;Ot.info.autoReset=!1;_t=new nh(Ot),Yd=new pn(mg,1,.01,100),ps=new ls(-1,1,1,-1,.01,100);Yd.layers.enableAll();ps.layers.enableAll();G={yaw:172,pitch:10,zoom:1,pan:new N,ortho:!1,fitYaw:172,fitPitch:10,standard:"corner",w:1,h:1,get now(){return this.ortho?ps:Yd}},rt={yaw:172,pitch:10,dist:1,pivot:new N,sx:0,sy:0},sn={dist:1,pivot:new N,sx:0,sy:0},pr={at:new N,half:new N(.1,.1,.1)},pa=!1,Zd=n=>{pa=n,ot()},xt=null,ha=!0,gg=-10,Wd=0,ot=()=>{ha=!0};On=rt,Th=()=>2*rt.dist*fr/Math.max(1,G.h),Xd=K("stage");new ResizeObserver(()=>{Jd(),ot()}).observe(Xd);fg=0;requestAnimationFrame(vg);window.networkAnatomy={run(n){for(let e=0;e<n*30;e++)ot(),_g(1/30)},renderer:Ot,cam:G,scene:_t.scene};bn=new Map,ua=null,Mh=0,Sh=null,da=!1,wh=null,Eh=!1,wn=matchMedia("(pointer: coarse)").matches,ai=()=>wn?"Tap":"Click";yg=(n,e,t)=>{G.yaw+=n*t,G.pitch=Math.min(85,Math.max(-85,G.pitch+e*t)),G.standard=null,xt.turned?.(),ot()},Mg=n=>{let e=Ai.getBoundingClientRect();return{x:n.clientX-e.left,y:n.clientY-e.top}};Ai.addEventListener("pointerdown",n=>{wn=n.pointerType==="touch",document.body.classList.toggle("touch",wn),document.activeElement?.blur?.(),Ai.setPointerCapture(n.pointerId);let e=Mg(n);if(bn.set(n.pointerId,e),bn.size===1)wh=e,da=n.button>0,Eh=n.button>0||n.shiftKey;else{let[t,i]=[...bn.values()];Mh=Math.hypot(t.x-i.x,t.y-i.y),Sh={x:(t.x+i.x)/2,y:(t.y+i.y)/2},da=Eh=!0}});Ai.addEventListener("pointermove",n=>{let e=Mg(n),t=bn.get(n.pointerId);if(!t){n.pointerType!=="touch"&&(wn=!1,document.body.classList.remove("touch"),ua=e);return}if(bn.set(n.pointerId,e),bn.size>=2){let[i,s]=[...bn.values()],r=Math.hypot(i.x-s.x,i.y-s.y),a={x:(i.x+s.x)/2,y:(i.y+s.y)/2};r>1&&Mh>1&&ga(Mh/r),$d(a.x-Sh.x,a.y-Sh.y),Mh=r,Sh=a;return}Math.hypot(e.x-wh.x,e.y-wh.y)>(wn?10:5)&&(da=!0),da&&!xt.flat&&(Eh?$d(e.x-t.x,e.y-t.y):yg(e.x-t.x,e.y-t.y,.3))});Sg=n=>{let e=bn.get(n.pointerId);bn.delete(n.pointerId),e&&!bn.size&&!da&&n.type==="pointerup"&&xt.press?.(e.x,e.y),bn.size===1&&(wh=[...bn.values()][0],da=Eh=!0),ot()};Ai.addEventListener("pointerup",Sg);Ai.addEventListener("pointercancel",Sg);Ai.addEventListener("pointerleave",()=>{bn.size||(ua=null,xt?.hover?.(-1,-1),ot())});Ai.addEventListener("contextmenu",n=>n.preventDefault());Ai.addEventListener("wheel",n=>{n.preventDefault(),ga(Math.exp(Math.min(120,Math.max(-120,n.deltaMode?n.deltaY*30:n.deltaY))*.0016))},{passive:!1});ko=new Set,KS=n=>/^(INPUT|TEXTAREA|SELECT)$/.test(n.target.tagName);addEventListener("keydown",n=>{if(n.ctrlKey||n.metaKey||n.altKey)return;if(KS(n)){n.key==="Escape"&&n.target.blur();return}if((n.key===" "||n.key==="Enter")&&/^(BUTTON|A)$/.test(n.target.tagName))return;let e=n.key.length===1?n.key.toLowerCase():n.key;if(xt?.modal?.()){e==="Escape"&&xt.key(e,n);return}if(/^(w|a|s|d|q|e|-|=|\+|ArrowUp|ArrowDown|ArrowLeft|ArrowRight)$/.test(e)&&!xt?.flat){if(/^Arrow/.test(e)&&n.target.closest?.("[data-scroll]"))return;ko.add(e),n.preventDefault();return}xt?.key?.(e,n)&&n.preventDefault()});addEventListener("keyup",n=>{ko.delete(n.key.length===1?n.key.toLowerCase():n.key),Kd=n.shiftKey});addEventListener("blur",()=>ko.clear());Kd=!1;addEventListener("keydown",n=>{Kd=n.shiftKey});qd=new ao;qd.layers.enableAll();bg=K("lines"),QS=K("tags"),fa=new Map,Qd="",Oo="",pg=document.createElement("canvas").getContext("2d"),bh=new Map;document.fonts?.ready.then(()=>{bh.clear(),ot()});Uo=new N;eb=n=>n.front&&n.x>0&&n.y>0&&n.x<G.w&&n.y<G.h;zs=n=>n.toFixed(1),at={inside:eb,line(n,e,t){let i=`M${zs(n.x)} ${zs(n.y)}L${zs(e.x)} ${zs(e.y)}`;t?Oo+=`<path class="${t}" d="${i}"/>`:Qd+=i},dot(n,e="dot",t=2.5){Oo+=`<circle class="${e}" cx="${zs(n.x)}" cy="${zs(n.y)}" r="${t}"/>`},svg(n){Oo+=n},tag(n,e,t,i,s,r){jd.add(n);let a=fa.get(n);a||(a=S(r?"button":"div"),fa.set(n,a),QS.append(a));let o=Array.isArray(s)?s.join(""):s;return a.dataset.t!==o&&(a.dataset.t=o,Array.isArray(s)?a.replaceChildren(...s.map((l,c)=>S(["i","span","em"][c],{},l))):a.textContent=s),a.className!==i&&(a.className=i),a.onclick=r||null,a.style.transform=`translate(${zs(e)}px,${zs(t)}px)`,a},name(n,e,t,i){let s=Zi(t)+16,r=Math.min(G.w-s-4,Math.max(4,e.x+12)),a=Math.min(G.h-28,Math.max(4,e.y-32));this.line(e,{x:r+6,y:a+20},i?"lead lit":"lead"),this.dot(e,i?"dot lit":"dot",3),this.tag(n,r,a,"label"+(i?" lit":""),t)}},ms=n=>S("p.viewnote",{},n),wg=n=>n>=1?`${fs(n,2)} m`:`${fs(n*1e3,2)} mm`});async function Ng(n,e){let t=++ef;if(dn(Hg),document.body.dataset.mode="inspect",x.id!==n||!x.ready){x.id=n,x.ready=!1;let i=Xi(n);of.add(i.Name),lf.delete(i.Category),rf.put([n,...rf.all().filter(r=>r!==n)].slice(0,7)),Te()&&(x.list=!1),yt(),K("wait").hidden=!1;let s;try{s=te.cable[n]?new si(n):await ks.make(n)}catch{t===ef&&(K("wait").hidden=!0,x.message="That model could not be loaded. Check the connection and try again.",ba());return}if(t!==ef){s.dispose();return}lb(),x.cable=s instanceof si?s:null,x.kit=x.cable?null:s,_t.scene.add(s.root),s.root.updateMatrixWorld(!0),Object.assign(x,{target:0,current:0,focus:-1,hover:-1,section:!1,exploded:!1,playing:!1,spread:0,alone:null,cutAxis:2,cutAt:.45,ready:!0,still:0}),x.looks.clear(),ih(!1),e&&(x.target=x.current=Math.min(oi(),e)),x.message=x.target?x.cable?"":Dh(x.target):Dg(),Ug(),ya("corner"),K("wait").hidden=!0,Yn(16,1.16),Tn()}else _t.scene.add((x.cable||x.kit).root),ya("corner"),Yn(16,1.16),Tn();document.title=`${Un(n)} \xB7 Network Anatomy`,yt(),K("left").querySelector(".item.on")?.scrollIntoView({block:"nearest"})}function lb(){x.cable?.dispose(),x.kit?.dispose(),x.cable=x.kit=null}function Tn(){let n=K("stage");n.classList.remove("fade"),n.offsetWidth,n.classList.add("fade")}function Ug(){x.cable?.setPeel(x.current),x.kit?.setApart(x.current)}function ya(n){let e=!!x.cable,t=te.item[x.id],[i,s]=n==="front"?[e?-90:180,0]:n==="side"?[e?0:90,0]:n==="top"?[e?0:180,90]:[e?-48:t.ViewYaw,e?20:t.ViewPitch];Yi(i,s,n)}function Ji(){x.section&&x.cable?ya("front"):ya("corner")}function _a(n){x.cable&&(x.section=!1),ya(n),kn()}function hb(n){if(n<0)return;x.playing=!1;let e=x.cable?x.cable.spec.Layers[n].About:x.kit.parts[n].about;if(x.alone!==null||x.exploded||x.section&&x.kit)return x.focus=x.focus>=0&&Ma(x.focus)===Ma(n)?-1:n,x.focus>=0&&(St(`${Sa(n)}: ${e}`),x.tab=1),yt(),cf();x.focus=n;let t=Hs();if(x.cable){let i=Mn(Sa(n));n>=oi()?St(`The ${i}: nothing left to strip off it.`):(x.section&&(x.section=!1,Ji()),n>=t?(x.target=n+1,St(n===t?`Stripped the ${i}.`:`Stripped back down through the ${i}.`)):(x.target=n,St(`Put the ${i} back on`+(n<t-1?", and the layers inside it.":"."))))}else{let i=x.kit.parts[n];i.step?i.step<=Math.round(x.kit.apart)?(x.target=i.step-1,St(`Undone: step ${i.step}, ${Mn(Vs(i.step).Title)}`+(i.step<t?", and the steps after it.":"."))):i.step===t+1?(x.target=i.step,St(Dh(i.step))):St(`Not yet. Next is step ${t+1}: ${Mn(Vs(t+1).Title)}.`):St(`${i.group}: that stays (it\u2019s the base or the wiring).`)}x.tab=1,yt(),cf()}function va(n){let e=Hs(),t=Math.min(oi(),Math.max(0,e+n));if(t!==e){if(x.exploded=!1,x.target=t,x.cable){let i=Mn(x.cable.spec.Layers[n>0?e:t].Name);St(n>0?`Stripped the ${i}.`:`Put the ${i} back on.`)}else St(n>0?Dh(t):`Undone: step ${e}, ${Mn(Vs(e).Title)}.`);x.section&&n>0&&(x.section=!1,Ji()),yt()}}function ub(n){n===Hs()&&n--,x.playing=x.exploded=!1,x.section&&(x.section=!1,Ji()),x.target=n,St(x.kit?n?Dh(n):Dg():n?`Stripped back through the ${Mn(x.cable.spec.Layers[n-1].Name)}.`:"All back together."),yt()}function Fg(){let n=x.target>.5;x.playing=x.exploded=!1,x.section&&(x.section=!1,Ji()),x.target=n?0:oi(),St(n?"All back together.":x.cable?"Every layer stripped back, each stepped to show the one beneath.":"Fully apart, a step at a time."),yt()}function Og(){x.playing=!x.playing,x.playing&&(x.section&&(x.section=!1,Ji()),x.exploded=!1,x.focus=-1,x.dir=x.target>oi()-.5?-1:1,x.still=100),yt(),ot()}function ff(){if(x.cable)for(let n=0;n<x.cable.n;n++)x.cable.setLook(n,Vo(n));else if(x.kit)for(let n of new Set(x.kit.parts.map(e=>e.group)))x.kit.setLook(n,Vo(n));ot()}function Uh(){let n=x.alone!==null;x.alone=null,x.looks.clear(),ff(),n&&ma(),St("Everything\u2019s shown again."),yt()}function pf(n){if(n<0)return;let e=Ma(n);x.alone===e?(x.alone=null,St("The rest is back.")):(x.alone=e,St(`${Sa(n)}, on its own.`)),x.focus=n,ff(),x.kit&&ma(),yt()}function xr(n,e){if(n<0)return;x.alone!==null&&(x.alone=null,x.kit&&ma());let t=Ma(n);x.looks.get(t)===e&&(e="shown"),e==="shown"?x.looks.delete(t):x.looks.set(t,e),St(`${Sa(n)}: ${e==="hidden"?"hidden":e==="ghost"?"see-through":"shown again"}.`),x.focus=n,ff(),yt()}function Lh(n){n!==pa&&(Zd(n),n?(Eg=G.ortho,G.ortho=!0):G.ortho=Eg)}function xa(n){let e=kg();n===e&&n!==1||(x.playing=!1,x.section&&(x.section=!1,Ji()),Lh(!1),x.exploded=!1,e===2&&x.kit&&(x.target=0),x.labels=x.measure=n!==0&&!(Te()&&n===4&&x.kit),n===0&&St("As it looks, with nothing over it."),n===1&&St("Every layer and the main parts named and numbered, as they are in the info sheet."),n===3&&(Lh(!0),St("Drawn in line, without perspective. The spacing between layers and parts is as the model\u2019s drawn, not a maker\u2019s drawing.")),n===4&&Bg(),n===2&&(x.cable?(x.target=0,x.exploded=!0,Ji(),St("Each layer drawn out along the cable, in the order they\u2019re built up. An illustration: the layers are at one scale, but the gaps aren\u2019t real.")):(x.target=oi(),St("Fully apart, a step at a time. The parts are laid out beside it to be seen, not where they\u2019d be put."))),yt())}function Bg(){x.playing=x.exploded=!1,x.section=!x.section,x.section&&(x.target=0),x.cable?(St(x.section?"The cut end, square on: every layer in section.":""),Ji()):(x.section&&zg(),St(x.section?"Cut through: slide the bar to move the cut. Hatched faces are where it\u2019s sliced. An illustration: the insides are simplified.":"")),yt()}function zg(){let n=ri(G.yaw,G.pitch)[2],e=[n.x,n.y,n.z][x.cutAxis];x.cutSide=e<=0?1:-1}function db(){x.cutAxis=x.cutAxis===2?0:x.cutAxis===0?1:2,ya("corner"),zg(),x.cutAxis===0&&Yi(x.cutSide<0?-128:128,G.pitch),x.cutAxis===1&&Yi(G.yaw,52),yt()}function fb(){let n=x.section&&!!x.kit;if(ih(n),!n)return;let e=x.kit.unit,t=En(x.cutAxis===0?x.cutSide:0,x.cutAxis===1?x.cutSide:0,x.cutAxis===2?x.cutSide:0),i=e.half.getComponent(x.cutAxis);ds.setFromNormalAndCoplanarPoint(t.clone().negate(),e.at.clone().addScaledVector(t,i*1.001+(-i*.98-i*1.001)*x.cutAt))}function Ho(n){x.full=n,document.body.classList.toggle("full",n),n?document.documentElement.requestFullscreen?.().catch(()=>{}):document.fullscreenElement&&document.exitFullscreen(),yt()}function Vg(){x.labels?!x.all&&x.kit?x.all=!0:x.labels=x.all=!1:(x.labels=!0,x.all=!1),kn()}function pb(n,e){let t=K("tip"),i=x.hover;if(i<0||wn){t.hidden=!0;return}let s=Hs(),r=Sa(i),a;if(x.alone!==null||x.exploded||x.section&&x.kit)a="click to read about it";else if(x.cable)a=i>=oi()?"":i>=s?"click to strip":"click to put back";else{let o=x.kit.parts[i];a=o.step?x.kit.isOff(i)?"click to put back":o.step===s+1?`click: ${Mn(Vs(o.step).Title)}`:`later: step ${o.step}`:""}lt(t,S("span",{},r),a&&S("em",{},`(${a})`)),t.hidden=!1,t.style.transform=`translate(${Math.max(4,Math.min(G.w-t.offsetWidth-6,n+16))}px,${Math.min(G.h-34,e+16)}px)`}function mb(){let n=[];if(x.cable){let d=x.cable,[,u,g]=ri(On.yaw,On.pitch),p=u.clone().multiplyScalar(.75).addScaledVector(g,-.66);d.spec.Layers.forEach((v,f)=>{if(Vo(f)==="hidden")return;let m=kt(!x.section&&(x.current>.5||d.exploded)&&d.onSurface(f,p)||d.onFace(f));if(!at.inside(m))return;let y=x.measure&&!Te()&&v.Kind!=="Conductor"&&v.Kind!=="Filler"?`${fs(v.To-v.From)} mm`:"";n.push({i:f,p:m,text:[`${f+1}`,v.Name,y]})})}else{let d=x.kit,u=Hs(),g=x.hover>=0?d.parts[x.hover].group:x.focus>=0?d.parts[x.focus].group:null,p=[];for(let f of d.leaders){let m=d.parts[f.i];if(!d.visible(m))continue;let y=kt(d.centre(f.i));at.inside(y)&&p.push({i:f.i,p:y,text:[`${f.number}`,m.group+(f.n>1?` (x${f.n})`:""),""],score:m.group===g?3e3:m.step===u+1?2e3:m.step===u&&u>0?1e3:(m.scenery?.1:1)*m.bulk})}let v=x.all?p.length:Math.min(Te()?5:8,Math.max(3,Math.floor((G.h-40)/30)));Rh=Math.max(0,p.length-v),n.push(...p.sort((f,m)=>m.score-f.score).slice(0,v))}if(!n.length)return;for(let d of n)d.w=Zi(d.text[0])+Zi(d.text[1])+(d.text[2]?Zi(d.text[2])+8:0)+24;let e=Math.max(...n.map(d=>d.w)),t=x.cable&&x.cable.R/Th(),i=(d,u,g)=>at.tag("l"+d.i,u,g,"label"+(Ch(d.i)?" lit":""),d.text,()=>gb(d.i)),s=(d,u)=>{at.line(d.p,u,Ch(d.i)?"lead lit":null),at.dot(d.p,Ch(d.i)?"dot lit":"dot")};if(hf=e+40,x.cable&&!x.section&&(x.current>.5||x.cable.exploded)){if(Te()){let d=n.sort((f,m)=>f.p.x-m.p.x),u=t*(x.cable.exploded?2.5:1.6)+14,g=Math.min(27,Math.max(20,(G.h-60-Math.max(...d.map(f=>f.p.y))-u)/d.length)),p=-1e9,v=-1e9;for(let f of d){p=Math.max(f.p.y+u,p+g);let m=v=Math.max(f.p.x,v+7),y=Math.min(Math.max(4,G.w-f.w-4),Math.max(4,m-f.w)),C=Math.min(p,G.h-g);s(f,{x:Math.min(y+f.w,Math.max(y,m-.5)),y:C}),i(f,y,C)}}else{let d=n.sort((y,C)=>C.p.x-y.p.x),u=t+22,g=Math.min(28,Math.max(21,(Math.min(...d.map(y=>y.p.y))-u-72)/d.length)),p=1e9,v=1e9,f=0,m=d[0].p.x;for(let y of d){p=Math.min(y.p.y-u,p-g);let C=v=Math.min(y.p.x,v-8);f=Math.max(f,C+y.w-m);let w=Math.min(Math.max(4,G.w-y.w-6),Math.max(66,C)),R=Math.max(p,68);s(y,{x:Math.min(w+y.w,Math.max(w,C+.5)),y:R+g-4}),i(y,w,R)}hf=Math.max(0,f)+12}return}let r,a=!1,o=-1;if(x.kit){let d=x.kit.boundsNow(),u=1e9,g=-1e9;for(let p=0;p<8;p++){let v=kt(En(p&1?d.max.x:d.min.x,p&2?d.max.y:d.min.y,p&4?d.max.z:d.min.z));u=Math.min(u,v.x),g=Math.max(g,v.x)}r=g+24,r+e>G.w-8&&(u-24-e>8?(r=u-24-e,a=!0):r=G.w-e-8)}else{let d=Math.max(...n.map(u=>u.p.x));for(let u=0;u<8;u++)d=Math.max(d,kt(En(0,x.cable.R*Math.sin(u*Math.PI/4),x.cable.R*Math.cos(u*Math.PI/4))).x);r=Math.min(G.w-e-10,Math.max(10,d+24)),a=r<d+10,a&&(r=Te()?10:66),Te()&&x.section&&(a=!1,r=Math.max(10,G.w/2-e/2),o=kt(En(0,-x.cable.R,0)).y+16)}let l=Math.min(x.all||o>0?24:28,(G.h-40)/n.length),c=o>0?n.sort((d,u)=>d.i-u.i):n.sort((d,u)=>d.p.y-u.p.y),h=Math.min(G.h-c.length*l-10,Math.max(Te()?10:50,c.reduce((d,u)=>d+u.p.y,0)/c.length-c.length*l/2));o>0&&(h=Math.min(o,G.h-c.length*l-6)),c.forEach((d,u)=>{let g=h+u*l+1;o>0?at.tag("b"+d.i,d.p.x-10,d.p.y-10,"badge"+(Ch(d.i)?" lit":""),`${d.i+1}`):s(d,{x:a?r+d.w:r,y:g+l/2-1}),i(d,r,g)}),x.kit&&Rh&&at.tag("more",Math.min(G.w-240,r),h+c.length*l+4,"more",wn?`+${Rh} more: tap a part to name it`:`+${Rh} more: point at a part, or L for all`)}function gb(n){x.focus=x.focus===n?-1:n,x.focus>=0&&(x.tab=1),yt(),cf(),ot()}function xb(){let[n,e,t]=ri(On.yaw,On.pitch),i={x:44,y:G.h-44},s=!!x.cable;at.svg(`<circle class="gz" cx="${i.x}" cy="${i.y}" r="36"/>`);let r=[[En(-1,0,0),"X","#e0615c",s?"front":"side"],[En(0,1,0),"Y","#73c76b","top"],[En(0,0,1),"Z","#5c99f2",s?"side":"front"]].map(([a,o,l,c])=>({x:a.dot(n),y:a.dot(e),z:a.dot(t),n:o,col:l,v:c})).sort((a,o)=>o.z-a.z);for(let a of r){let o={x:i.x+a.x*25,y:i.y-a.y*25};at.svg(`<path d="M${i.x} ${i.y}L${o.x} ${o.y}" stroke="${a.col}" stroke-width="2" opacity="${a.z>0?.6:1}"/>`);let l=at.tag("gz"+a.n,o.x-9,o.y-9,"axis"+(a.z>0?" far":""),a.n,()=>_a(a.v));l.style.background=a.col,l.title={front:s?"Cut end, square on":"Front view",side:"Side view",top:"Top view"}[a.v],l.setAttribute("aria-label",l.title)}}function _b(){let n=Th(),e=n*(Te()?80:120),t=10**Math.floor(Math.log10(e)),i=e/t>=5?5*t:e/t>=2?2*t:t,s=G.w-18,r=s-i/n,a=G.h-18,o=(r+s)/2;at.svg(`<path class="ink" d="M${r} ${a}H${s}M${r} ${a-7}V${a+1}M${s} ${a-7}V${a+1}M${o} ${a-4}V${a+1}"/>`);let l=(G.ortho?"":"\u2248 ")+wg(i);at.tag("scale",o-Zi(l,'12px "Roboto Mono", monospace')/2-2,a-27,"mono",l);let c=x.cable;if(!c||c.exploded||Vo(0)==="hidden"||Math.abs(x.current-x.target)>.01)return;let[,h,d]=ri(On.yaw,On.pitch),u=En(1,0,0).cross(d),g=u.length()<.25;g?u.copy(h):u.normalize();let p=En(g?0:-c.endOf(0)+Math.min(.03,Math.max(.012,c.R*1.2)),0,0),v=kt(p.clone().addScaledVector(u,c.R)),f=kt(p.clone().addScaledVector(u,-c.R));if(!v.front||!f.front)return;v.y>f.y&&([v,f]=[f,v]);let m=`\xD8 ${fs(c.data.outerR*2)} mm`,y=(D,P)=>{let O=Math.hypot(P.x-D.x,P.y-D.y)||1,k=(P.x-D.x)/O,U=(P.y-D.y)/O,V=(X,j)=>`M${X.x} ${X.y}l${j*k*8-U*3.5} ${j*U*8+k*3.5}M${X.x} ${X.y}l${j*k*8+U*3.5} ${j*U*8-k*3.5}`;return`M${D.x} ${D.y}L${P.x} ${P.y}`+V(D,1)+V(P,-1)};if(g){let D=Math.max(24,Math.hypot(f.x-v.x,f.y-v.y)/2+26),P={x:v.x-D,y:v.y},O={x:f.x-D,y:f.y};at.svg(`<path class="ink thin" d="M${v.x} ${v.y}H${P.x-6}M${f.x} ${f.y}H${O.x-6}"/><path class="ink" d="${y(P,O)}"/>`),at.tag("od",P.x-Zi(m,'12px "Roboto Mono", monospace')-14,(P.y+O.y)/2-9,"mono",m);return}let C=x.current>.5&&!Te(),w=C?f:v,R=C?v:f,E=Math.hypot(w.x-R.x,w.y-R.y)||1,_=(w.x-R.x)/E,T=(w.y-R.y)/E;at.svg(`<path class="ink" d="${y(v,f)}M${w.x} ${w.y}l${_*18} ${T*18}"/>`),at.tag("od",w.x+_*30-Zi(m,'12px "Roboto Mono", monospace')/2,w.y+T*30-9,"mono",m)}function yt(){document.body.classList.toggle("nolist",!x.list||x.full),document.body.classList.toggle("noinfo",!x.info||x.full||Te()&&x.list),document.body.classList.toggle("narrow",Te()),vb(),gr(),Fh(),kn(),ba(),ot()}function vb(){if(!Te()||x.full){K("head").replaceChildren();return}lt(K("head"),Ao(),S("button.square.ghost",{"aria-label":"Previous item",onclick:()=>Bo(-1)},Fe("back")),S("strong.name",{},Un(x.id)),S("button.square.ghost",{"aria-label":"Next item",onclick:()=>Bo(1)},Fe("shut")),S("button"+(x.list?".on":""),{"aria-expanded":x.list,onclick:()=>{x.list=!x.list,x.list&&(x.info=!1),yt()}},"Browse"),S("button"+(x.info?".on":""),{"aria-expanded":x.info,onclick:()=>{x.info=!x.info,x.info&&(x.list=!1),yt()}},"Info"))}function ba(){let n=Hs(),e=oi(),t=Te(),i=x.ready?n>=e?x.cable?"All stripped":"Fully apart":x.cable?t?`Strip layer ${n+1} of ${e}`:`Strip the ${Mn(x.cable.spec.Layers[n].Name)}`:t?`Next: step ${n+1} of ${e}`:`Step ${n+1}: ${Vs(n+1).Title}`:"\u2026",s=x.ready?x.cable?n?`Stripped: ${n} of ${e} layers, each stepped back to show the one beneath.`:"A clean cut: the cross-section shows every layer.":n?`Step ${n} of ${e}.`:"Assembled, as fitted.":"";lt(K("foot"),!x.full&&S("p.say",{role:"status"},x.message||s),S("div.prog",{role:"group","aria-label":`${n} of ${e} steps`},Array.from({length:e},(r,a)=>{let o=`${a+1}. ${x.cable?x.cable.spec.Layers[a].Name:Vs(a+1).Title}`;return S("button"+(a<n?".done":a===n?".now":""),{title:o,"aria-label":"Go to step "+o,tabindex:-1,onclick:()=>ub(a+1)})})),S("div.row",{},S("button",{"data-k":"back",disabled:n<=0,onclick:()=>{x.playing=!1,va(-1)}},Fe("back"),"Put back"),S("button.main.grow",{"data-k":"next",disabled:n>=e,onclick:()=>{x.playing=!1,va(1)}},S("span",{},i),Fe("shut")),S("button"+(x.playing?".on":""),{"data-k":"play",onclick:Og},Fe(x.playing?"pause":"play"),x.playing?"Pause":n>=e&&e?"Play back":"Play"),!t&&!x.full&&S("button.square",{"data-k":"panels","data-tip":(x.list||x.info?"Hide the panels":"Show the panels")+"  (H)","aria-label":x.list||x.info?"Hide the panels":"Show the panels",onclick:Gg},Fe("panels"))))}function Gg(){Te()?(x.info=!x.info,x.list=!1):x.list=x.info=!(x.list||x.info),yt()}function kn(){let n=Te(),e=yb();n&&!x.tools&&(e=e.filter(s=>["labels","reset","expand","shrink"].includes(s.i))),n&&e.unshift({i:"tools",n:x.tools?"Fewer tools":"More tools",act:()=>{x.tools=!x.tools,kn()},on:x.tools}),lt(K("bar"),e.map(s=>S("button.tool"+(s.on?".on":"")+(s.gap&&!n?".gap":""),{"data-k":"t"+s.i,"data-tip":s.n+(s.k&&!wn?`  (${s.k})`:""),"aria-label":s.n,"aria-pressed":s.on===void 0?null:!!s.on,onclick:()=>{s.act(),wn&&s.k&&(St(s.n+"."),ba())}},Fe(s.i))),x.angles&&!n&&S("div.flyout",{role:"group","aria-label":"Angle and perspective"},Wg().map(([s,r,a,o,l])=>S("button"+(l?".on":""),{onclick:o},Fe(s),S("span",{},r),S("kbd",{},a)))));let t=kg();lt(K("modes"),ob.map((s,r)=>S("button"+(r===t?".on":""),{"data-k":"m"+r,"aria-pressed":r===t,onclick:()=>xa(r)},s)));let i=[];if(x.section&&x.kit&&i.push(S("div.cut",{},S("button.chip",{"data-k":"cut",onclick:db},["From the side","From above","From the front"][x.cutAxis]),S("input",{type:"range",min:0,max:1,step:.002,value:x.cutAt,"aria-label":"How deep the cut is",oninput:s=>{x.cutAt=+s.target.value,ot()}}))),x.ready&&(x.focus>=0||Ih())){let s=x.focus,r=s>=0?Ma(s):null,a=x.looks.get(r),o=(l,c,h,d,u)=>S("button.tool"+(d?".on":""),{"data-k":"s"+l,"data-tip":c+(h&&!wn?`  (${h})`:""),"aria-label":c,onclick:u},Fe(l));i.push(S("div.sel",{},S("span",{},s>=0?Sa(s):x.alone!==null?`${x.cable?x.cable.spec.Layers[x.alone].Name:x.alone} only`:`${x.looks.size} ${x.looks.size===1?"change":"changes"}: hidden or see-through`),s>=0&&[o("isolate",x.alone===r?"Show the rest too":"Show only this","I",x.alone===r,()=>pf(s)),o("ghost",a==="ghost"?"Make it solid":"Make it see-through","T",a==="ghost",()=>xr(s,"ghost")),o(a==="hidden"?"hidden":"eye",a==="hidden"?"Show it":"Hide it","N",a==="hidden",()=>xr(s,"hidden")),o("clear","Let go of it","",!1,()=>{x.focus=-1,yt()})],Ih()&&S("button.chip.on",{"data-k":"all",onclick:Uh},"Show all")))}lt(K("pickbar"),i),ot()}function Cg(n,e,t,i,s,r){let a=x.ready?Ma(n):null,o=x.ready?Vo(a):"shown";return S("div.comp"+(s?".on":"")+(r?".off":""),{},S("div.comprow",{},S("button.comppick",{"data-k":"o"+n,"aria-expanded":s,onclick:()=>{x.focus=s?-1:n,yt()}},S("i.swatch",{style:`background:${i}`}),S("span",{},e),S("small",{},t)),S("button.eye"+(o!=="shown"?".lit":""),{"data-k":"e"+n,"aria-label":(o==="hidden"?"Show ":"Hide ")+e,onclick:()=>xr(n,o==="shown"||x.alone!==null?"hidden":o)},Fe(o==="hidden"?"hidden":o==="ghost"?"ghost":"eye"))),s&&[S("p",{},x.cable?x.cable.spec.Layers[n].About:x.kit.parts[n].about),S("div.chips",{},S("button.chip"+(x.alone===a?".on":""),{onclick:()=>pf(n)},x.alone===a?"Show the rest":"Only this"),S("button.chip"+(x.looks.get(a)==="ghost"?".on":""),{onclick:()=>xr(n,"ghost")},"See-through"),S("button.chip"+(x.looks.get(a)==="hidden"?".on":""),{onclick:()=>xr(n,"hidden")},x.looks.get(a)==="hidden"?"Show":"Hide"),S("button.chip",{disabled:!Ih(),onclick:Uh},"Show all"))])}function Xg(n){let e=zo.all(),t=e.includes(n);zo.put(t?e.filter(i=>i!==n):[...e,n]),n===x.id&&(St(t?"Taken out of your favourites.":"Added to your favourites, at the top of the list."),ba()),gr(),Fh()}function Fh(){let n=K("right");if(!x.info||x.full){n.replaceChildren();return}let e=x.id,t=te.cable[e],i=t?t.spec:te.item[e],s=te.entry[e],r=Xi(e),a=zo.all().includes(e),o=i.Era,l=o.indexOf(":"),c=o==="Current"?"":l>0&&/^(Current|Legacy)/.test(o)?o.slice(l+1).trim():o,h=Hs(),d=[S("p.path",{},r.Name),S("div.titlerow",{},S("h1",{},i.Name),S("button.square.ghost",{"data-k":"star","aria-pressed":a,"aria-label":a?"Take out of favourites":"Add to favourites",onclick:()=>Xg(e)},Fe(a?"starOn":"star",a?"gold":""))),S("div.tags",{},S("span.tag"+(s.Legacy?".legacy":".current"),{},s.Legacy?"Legacy":"Current"),s.Voltage&4?S("span.tag",{},"33 kV"):null,s.Voltage&2?S("span.tag",{},"11 kV"):null,s.Voltage&1?S("span.tag",{},"LV"):null)],u=[c&&S("p.era",{},c[0].toUpperCase()+c.slice(1)),S("p.lead1",{},i.Summary)],g=[];if(t){let m=[...t.specs];m.splice(1,0,["Standard",i.Standard]),u.push(S("a.btn",{href:"#/compare/with/"+e},"Compare with another cable"),Rg(m,"Typical dimensions, as the model is drawn; they vary between makers."),xs("Where you\u2019ll find it",null,Ph(i.Where)),xs("How to identify it",null,Ph(i.Identify))),g.push(S("p.small",{},`From the outside in. ${ai()} one to read about it and light it up; ${ai().toLowerCase()} it on the cable to strip it.`),i.Layers.map((y,C)=>{let w=C<h&&C<i.Layers.length-1;return Cg(C,`${C+1}.  ${y.Name}`,w?"stripped":y.Kind==="Conductor"||y.Kind==="Filler"?"":`${fs(y.To-y.From)} mm`,fh(y.CoreColours?y.CoreColours[0]:y.Colour),C===x.focus,w)}))}else if(u.push(Rg(s.Specs,"Typical values; they vary between makers and network operators."),xs("Where you\u2019ll find it",null,Ph(i.Where)),xs("How to identify it",null,Ph(i.Identify))),x.kit&&x.ready){let m=x.kit,y=x.focus>=0?m.parts[x.focus]:null;g.push(xs("Stage by stage",m.count,S("p.small",{},`${ai()} a stage to read it and light up its parts.`),m.steps.map((C,w)=>{let R=w+1,E=y&&y.step===R;return S("div.pick"+(E?".on":""),{},S("button",{"data-k":"g"+R,"aria-expanded":!!E,onclick:()=>{x.focus=E?-1:m.parts.findIndex(_=>_.step===R),yt()}},S("b.mark",{},`${R}`),S("span",{},C.Title),S("small",{},R<=h?"done":R===h+1?"next":"")),E&&S("p",{},C.Detail))})),xs("Parts",m.leaders.length,S("p.small",{},`${ai()} one to read about it and light it up; ${ai().toLowerCase()} it on the model to take it off.`),m.leaders.map(C=>{let w=m.parts[C.i],R=w.step>0&&w.step<=h;return Cg(C.i,`${C.number}.  ${w.group}`+(C.n>1?` (x${C.n})`:""),R?"off":w.step?`stage ${w.step}`:"stays",ph(w.meshes[0].userData.base.userData.finish.colour),!!y&&y.group===w.group,R)})))}s.Related.length&&u.push(xs("Related",s.Related.length,s.Related.map(m=>S("a.related",{href:nn(m)},Fe(Ud(m)),S("span",{},Un(m),S("small",{},Os[m]?"Guide":Xi(m).Name)),Fe("shut","end"))))),s.References.length&&u.push(xs("Technical references",s.References.length,s.References.map(m=>te.references.find(y=>y.Code===m)).filter(Boolean).map(m=>S("div.ref",{},S("strong",{},m.Code),S("span",{},m.Title),m.Note&&S("small",{},m.Note),m.Url&&S("a",{href:m.Url,target:"_blank",rel:"noopener"},"Open in a new tab"))),S("p.note",{},"Titles checked against public listings in December 2026. Standards are revised: check the current issue before relying on one.")));let p=e+x.tab,v=n.dataset.id===p,f=t?i.Layers.length:x.kit&&x.ready?x.kit.leaders.length:"";n.dataset.id=p,lt(n,S("div.infohead",{},d,S("div.pages",{role:"group","aria-label":"Information"},["Overview",t?"Layers":"Parts"].map((m,y)=>S("button"+(x.tab===y?".on":""),{"data-k":"page"+y,"aria-pressed":x.tab===y,onclick:()=>{x.tab=y,Fh()}},m,y===1&&S("small",{},`${f}`))))),S("div.scroll",{"data-scroll":"info"+x.tab,tabindex:-1},x.tab?g:u)),v||(n.lastChild.scrollTop=0)}function uf(){Ig||=Object.fromEntries(te.order.map(t=>{let i=te.cable[t]?.spec,s=i||te.item[t],r=te.entry[t],a=Xi(t).Name;return[t,[Go(s.Name,s.Short,a,i?.Standard,r.Words,r.References.join(" ")),Go(s.Summary,s.Where,s.Identify,i?i.Layers.map(o=>o.Name).join(" "):s.Rating)]]}));let n=[],e=[];for(let t of te.order){let i=te.entry[t];if(Dt.volt&&!(i.Voltage&Dt.volt)||Dt.age&&!!i.Legacy!=(Dt.age===2))continue;let[s,r]=Ig[t];Nh(s,Dt.q)?n.push(t):Nh(s+r,Dt.q)&&e.push(t)}return Dt.q&&n.sort((t,i)=>Pg(Un(t),te.cable[t]?.spec.Name,Dt.q)-Pg(Un(i),te.cable[i]?.spec.Name,Dt.q)),[n,e]}function Bo(n){let e=te.order;if(Yg()){let i=uf().flat();i.length&&(e=i)}let t=e.indexOf(x.id);wi(nn(e[t<0?0:(t+n+e.length)%e.length]))}function df(n){let e=n===x.id,t=zo.all().includes(n);return S("div.item"+(e?".on":""),{},S("a",{href:nn(n),"data-k":"i"+n,"aria-current":e?"page":null,onclick:()=>{Te()&&(x.list=!1,e&&yt())}},S("img",{src:`img/${n}.webp`,alt:"",width:54,height:36,loading:"lazy",decoding:"async"}),S("span",{},Un(n))),S("button.fav"+(t?".set":""),{"aria-label":`${t?"Take":"Add"} ${Un(n)} ${t?"out of":"to"} favourites`,onclick:()=>Xg(n)},Fe(t?"starOn":"star",t?"gold":"")))}function gr(){let n=K("left");if(!x.list||x.full){n.replaceChildren();return}if(!n.firstChild){let s=S("input",{id:"search",type:"search",placeholder:"Filter equipment","aria-label":"Filter equipment",autocomplete:"off",value:Dt.q,oninput:r=>{Dt.q=r.target.value,gr(),n.querySelector("[data-scroll]").scrollTop=0},onkeydown:r=>{if(r.key==="Enter"&&Dt.q.trim()){let a=uf().flat()[0];a&&(r.target.blur(),Te()&&(x.list=!1),wi(nn(a)))}r.key==="Escape"&&Dt.q&&(r.stopPropagation(),r.target.value=Dt.q="",gr())}});n.append(S("label.search",{},Fe("search"),s),S("div.chips.filters"),S("div.scroll",{"data-scroll":"list",tabindex:-1}),S("footer",{},S("p",{},"\xA9 2026 James Procter. For education only.")))}lt(n.querySelector(".filters"),[["LV","volt",1],["11 kV","volt",2],["33 kV","volt",4],["Current","age",1],["Legacy","age",2]].map(([s,r,a])=>S("button.chip"+(Dt[r]===a?".on":""),{"data-k":"f"+s,"aria-pressed":Dt[r]===a,onclick:()=>{Dt[r]=Dt[r]===a?0:a,gr()}},s)));let e=n.querySelector(".scroll"),t=e.scrollTop,i=[];if(Yg()){let[s,r]=uf(),a=s.length+r.length;i.push(S("div.found",{},S("span",{role:"status"},a===0?"Nothing matches":a===1?"1 item":`${a} items`),S("button.link",{onclick:()=>{Object.assign(Dt,{q:"",volt:0,age:0}),K("search").value="",gr()}},"Show all")),a===0&&S("p.small",{},"Try fewer or shorter words, or take a filter off."),s.map(df),r.length>0&&s.length>0&&S("h2.mention",{},"Mentioned in"),r.map(df))}else{let s=zo.all(),r=rf.all().filter(a=>a!==x.id);s.length&&i.push(sf("Favourites","starOn",s)),r.length&&i.push(sf("Recently viewed","clock",r));for(let a of new Set(te.groups.map(o=>o.Category)))i.push(Sb(a,te.groups.filter(o=>o.Category===a).map(o=>sf(o.Name,o.Kind,o.Ids))))}lt(e,i),e.scrollTop=t}function bb(n,e){if(n==="Escape")return K("dialog").open?K("dialog").close():x.full?Ho(!1):Te()&&(x.list||x.info)?(x.list=x.info=!1,yt()):x.focus>=0&&(x.focus=-1,yt()),!0;let t={" ":()=>{x.playing=!1,va(1)},Enter:()=>{x.playing=!1,va(1)},Backspace:()=>{x.playing=!1,va(-1)},PageDown:()=>Bo(1),PageUp:()=>Bo(-1),"/":()=>{x.list=!0,Te()&&(x.info=!1),yt(),K("search").focus()},c:Bg,l:Vg,r:()=>{Ji(),kn()},f:ma,1:()=>_a("corner"),2:()=>_a("front"),3:()=>_a("side"),4:()=>_a("top"),o:()=>{G.ortho=!G.ortho,kn()},m:()=>{x.measure=!x.measure,kn()},x:Fg,b:()=>{Lh(!pa),kn()},v:()=>Ho(!x.full),5:()=>xa(0),6:()=>xa(1),7:()=>xa(2),8:()=>xa(3),9:()=>xa(4),i:()=>pf(nf()),t:()=>xr(nf(),"ghost"),n:()=>xr(nf(),"hidden"),u:Uh,p:Og,h:Gg,j:()=>wi("#/tour"),k:()=>wi(x.cable?"#/compare/with/"+x.id:"#/compare"),y:()=>wi("#/earthing"),z:()=>wi("#/faults"),g:()=>wi("#/learn"),Tab:()=>{if(document.activeElement&&document.activeElement!==document.body)return!1;Bo(e.shiftKey?-1:1)}}[n];return t&&x.ready?t()!==!1:!1}var sb,rb,zo,rf,af,ab,En,ob,x,Ah,ef,Dt,of,lf,tf,Lg,oi,Hs,Vs,Dg,cb,Dh,Ma,Sa,St,cf,Vo,Ih,nf,kg,Eg,hf,Rh,Hg,Tg,Ch,Wg,yb,Ag,Mb,xs,Ph,Rg,Go,$g,qg,Nh,Pg,Ig,Yg,Zg,sf,Sb,Gs=Nt(()=>{vn();yn();vh();Do();gs();Us();Co();ni();$i();sb="NetworkAnatomy.Favourites",rb="NetworkAnatomy.Recent",zo=Io(sb),rf=Io(rb),af=n=>Math.min(1,Math.max(0,n)),ab=n=>(n=af(n),n*n*(3-2*n)),En=(n,e,t)=>new N(n,e,t),ob=["Realistic","Annotated","Exploded","Blueprint","Section"],x={id:null,cable:null,kit:null,target:0,current:0,focus:-1,hover:-1,labels:!0,all:!1,measure:!0,section:!1,exploded:!1,spread:0,alone:null,looks:new Map,playing:!1,dir:1,still:0,message:"",cutAxis:2,cutAt:.45,cutSide:1,list:!Te(),info:!Te(),full:!1,tab:0,angles:!1,tools:!1,ready:!1},Ah=Te(),ef=0,Dt={q:"",volt:0,age:0},of=new Set,lf=new Set,tf=new Set,Lg=()=>x.id,oi=()=>x.cable?x.cable.n-1:x.kit?x.kit.count:0,Hs=()=>Math.round(x.target),Vs=n=>x.kit.steps[n-1];Dg=()=>x.cable?`${ai()} the ${Mn(x.cable.spec.Layers[0].Name)} to strip it, then each layer in turn. ${ai()} a stripped layer to put it back.`:`Step 1: ${Vs(1).Title}. ${ai()} the ${cb(1).map(Mn).join(" and ")} to do it. Loose parts go in the tray beside it; ${ai().toLowerCase()} one to put it back.`,cb=n=>{let e=new Map;for(let t of x.kit.parts)t.step===n&&e.set(t.group,(e.get(t.group)||0)+1);return[...e].map(([t,i])=>i>1?`${t} (x${i})`:t)},Dh=n=>{let e=Vs(n);return e?`Step ${n}: ${e.Title}. ${e.Detail}`+(n<oi()?"":"  That\u2019s it fully apart."):""};Ma=n=>x.cable?n:x.kit.parts[n].group,Sa=n=>x.cable?x.cable.spec.Layers[n].Name:x.kit.parts[n].group,St=n=>{x.message=n};cf=()=>K("right").querySelector(".comp.on")?.scrollIntoView({block:"nearest",behavior:Ct.matches?"auto":"smooth"});Vo=n=>x.alone!==null?n===x.alone?"shown":"hidden":x.looks.get(n)||"shown",Ih=()=>x.alone!==null||x.looks.size>0;nf=()=>{let n=x.hover>=0?x.hover:x.focus;return n<0&&(St(`Point at or pick a ${x.cable?"layer":"part"} first.`),ba()),n},kg=()=>x.section?4:x.exploded||x.kit&&oi()>0&&x.target>oi()-.5?2:pa?3:x.labels?1:0,Eg=!1;addEventListener("fullscreenchange",()=>{!document.fullscreenElement&&x.full&&Ho(!1)});hf=170,Rh=0,Hg={key:bb,modal:()=>K("dialog").open,turned:()=>Mb(),leave(){x.playing=!1,x.full&&Ho(!1),ih(!1),x.section=x.exploded=!1,Lh(!1),x.cable?.setExploded(!1),(x.cable||x.kit)?.root.removeFromParent(),K("bar").replaceChildren(),K("modes").replaceChildren(),K("pickbar").replaceChildren(),K("tip").hidden=!0},frame(){let n=x.cable,e=x.kit;if(n){if(x.section)return{at:En(0,0,0),half:En(25e-5,n.R,n.R)};let i=x.exploded?n.explodedLength:af(x.target)*(n.n-1)*n.step+Math.min(.16,Math.max(.07,n.R*6));return{at:En(i/2,0,0),half:En(i/2,n.R,n.R)}}if(!e)return{at:En(0,0,0),half:En(.1,.1,.1)};if(x.alone!==null)return eg(e.boundsOf(x.alone));let t=af(x.target/2);return{at:e.unit.at.clone().lerp(e.frame.at,t),half:e.unit.half.clone().lerp(e.frame.half,t)}},insets(){let n=Te(),e=n?14:34,t=n?26:56,i=n?54:68;return x.section&&x.kit&&(t+=n?0:40),n&&x.section&&x.labels&&x.cable&&(t=30+x.cable.n*24),{top:i,foot:t,left:e+(n?0:34)+(x.cable&&x.measure&&(x.section||G.standard==="front")?56:0),right:e+(x.labels&&!n?Math.min(hf,G.w*.45):0)}},shown(){let n=Hg.frame();if(x.cable)n.half.y=x.cable.R*1.05;else if(x.kit){let e=n.at.y+n.half.y,t=Math.min(x.kit.foot,e-.01);n.at.y=(e+t)/2,n.half.y=(e-t)/2}return n},tick(n){if(Ah!==Te()&&(Ah=Te(),x.list=x.info=!Ah,x.labels=!Ah,yt()),!x.ready)return!1;let e=!1;if(x.playing&&(e=!0,x.still>=(x.dir<0?.35:Math.min(5,Math.max(1.2,x.message.length*.035)))&&!x.cable?.exploded)){let s=Hs();(x.dir>0?s>=oi():s<=0)?(x.playing=!1,ba()):(va(x.dir),x.still=0)}x.current!==x.target?(x.current=Ct.matches?x.target:qn(x.current,x.target,n*Math.max(1.15,Math.abs(x.target-x.current)*1.2)),Ug(),e=!0,x.still=0):x.still+=n;let t=x.cable;if(t&&(x.exploded||t.exploded)&&(x.exploded&&!t.exploded&&x.current<.01&&(t.setExploded(!0),x.spread=0),t.exploded)){let s=x.exploded?1:0;x.spread!==s&&(x.spread=Ct.matches?s:qn(x.spread,s,n/.9),t.setSpread(ab(x.spread)),e=!0),!x.exploded&&x.spread<=0&&(t.setExploded(!1),Tn(),e=!0)}fb();let i=x.hover>=0?x.hover:x.focus;return t?t.light(i):x.kit.light(i>=0?x.kit.parts[i].group:null),e},press(n,e){x.angles&&(x.angles=!1,kn()),!(Te()&&(x.list||x.info))&&hb(Tg(n,e))},hover(n,e){let t=n<0||x.still<.15?-1:Tg(n,e),i=x.hover;return x.hover=t,pb(n,e),t!==i},over(){x.ready&&(x.measure&&_b(),xb(),x.labels&&!(x.cable&&(Math.abs(x.current-x.target)>.02||x.cable.exploded&&x.spread!==(x.exploded?1:0)))&&mb())}},Tg=(n,e)=>x.ready?(x.cable||x.kit).pick(mr(n,e)):-1;Ch=n=>n===x.hover||n===x.focus||x.kit&&x.focus>=0&&x.kit.parts[x.focus].group===x.kit.parts[n].group;Wg=()=>{let n=!!x.cable,e=x.section&&n,t=i=>()=>{x.angles=!1,_a(i)};return[["corner","Three-quarter view","1",t("corner"),G.standard==="corner"&&!e],["front",n?"Cut end, square on":"Front view","2",t("front"),G.standard==="front"&&!e],["side","Side view","3",t("side"),G.standard==="side"],["top","Top view","4",t("top"),G.standard==="top"],[G.ortho?"ortho":"persp",G.ortho?"Switch to perspective":"Switch to orthographic","O",()=>{G.ortho=!G.ortho,x.angles=!1,kn()},!1]]},yb=()=>{let n=x.cable,e=x.target>.5,t=(i,s,r,a,o,l)=>({i,n:s,k:r,act:a,on:o,gap:l});return[t("zoomIn","Zoom in","E",()=>ga(.78)),t("zoomOut","Zoom out","Q",()=>ga(1.28)),t("fit","Fit to view","F",ma),t("reset","Reset the camera","R",()=>{Ji(),kn()}),...Te()?Wg().map(([i,s,r,a,o],l)=>t(i,s,r,a,o,l===0)):[t(G.standard||"corner","Angle and perspective","1-4, O",()=>{x.angles=!x.angles,kn()},x.angles,1)],t("labels",x.labels?x.kit&&!x.all?"Labels: key parts":"Labels: all":"Labels: off","L",Vg,x.labels,1),t("measure","Scale and dimensions","M",()=>{x.measure=!x.measure,kn()},x.measure),t("explode",e?"Put it all back together":n?"Strip every layer":"Take it fully apart","X",Fg,e),Ih()&&t("eye","Show everything","U",Uh),t(x.full?"shrink":"expand",x.full?"Leave full screen":"Full screen","V",()=>Ho(!x.full),x.full,1)].filter(Boolean)};Mb=()=>{Ag!==G.standard&&(Ag=G.standard,kn())},xs=(n,e,...t)=>{let i=!tf.has(n);return S("section",{},S("button.sechead",{"data-k":"h"+n,"aria-expanded":i,onclick:()=>{i?tf.add(n):tf.delete(n),Fh()}},S("span",{},n),e!==null&&S("small",{},`${e}`),Fe(i?"open":"shut","end")),i&&t)},Ph=n=>S("p.cardtext",{},n),Rg=(n,e)=>xs("Specification",null,S("dl.spec",{},n.map(([t,i])=>[S("dt",{},t),S("dd",{},i)])),S("p.note",{},e));Go=(...n)=>{let e=n.filter(Boolean).join(" ").toLowerCase().replaceAll("\xB2","2").replaceAll("\xD7","x"),t=i=>i.replace(/[^\p{L}\p{N}.]/gu," ");return" "+t(e)+" "+(e.includes("-")?t(e.replaceAll("-",""))+" ":"")},$g=n=>n.replace(/^([\d.]+)(?=[^\d.])/,"$1 "),qg=n=>Go(n.replaceAll("-"," ")).split(" ").filter(Boolean),Nh=(n,e)=>qg(e).every(t=>n.includes(" "+t)||n.includes(" "+$g(t))),Pg=(n,e,t)=>{let i=Go(n),s=qg(t);return i.startsWith(" "+s.join(" "))||i.startsWith(" "+s.map($g).join(" "))?0:Nh(i,t)?1:Nh(Go(n,e),t)?2:3};Yg=()=>Dt.q.trim()||Dt.volt||Dt.age;Zg=(n,e)=>{n.has(e)?n.delete(e):n.add(e),gr()},sf=(n,e,t)=>{let i=of.has(n);return[S("button.group",{"data-k":"u"+n,"aria-expanded":i,onclick:()=>Zg(of,n)},Fe(e),S("span",{},n),S("small",{},`${t.length}`),Fe(i?"open":"shut","tiny")),i&&t.map(df)]},Sb=(n,...e)=>{let t=!lf.has(n);return[S("button.category",{"data-k":"y"+n,"aria-expanded":t,onclick:()=>Zg(lf,n)},S("span",{},n),Fe(t?"open":"shut","tiny")),t&&e]}});function Kg([n,e]){if(n==="with"&&te.cable[e])ce.ids.includes(e)||(ce.ids=[e,te.entry[e].Related.find(t=>te.cable[t])||te.cables.find(t=>t.spec.Id!==e).spec.Id]);else if(n){let t=n.split(",").filter(i=>te.cable[i]).slice(0,3);t.length>1&&(ce.ids=t)}ce.ids.length<2&&(ce.ids=[...te.ideas[0][1]]),document.title="Compare cables \xB7 Network Anatomy",dn(Tb),ce.table=!1,ce.target=ce.peel=0,Yi(-48,20,"corner"),pt.yaw=G.yaw+(Ct.matches?0:16),pt.pitch=G.pitch,_t.showFloor(!1),qo(),Tn()}function jg(){for(let n of ce.cells)n.dispose();ce.cells=[]}function qo(){jg(),ce.ids=ce.ids.slice(0,gf());let n=Math.max(...ce.ids.map(e=>te.cable[e].outerR))/1e3;ce.cells=ce.ids.map(e=>{let t=ce.scale?1:te.cable[e].outerR/1e3/n,i=Math.max(.36,n*7)*t,s=new si(e,i,(i-.09*t)/Math.max(6,Wo(e).Layers.length-1));return s.setPeel(ce.peel),_t.scene.add(s.root),s}),ce.target=Math.min(ce.target,Xo()),ce.fresh=!0,Ci("#/compare/"+ce.ids.join(",")),$o()}function $o(){document.body.classList.toggle("table",ce.table&&Te()),Ei("Compare cables",null,0,null,()=>Zt()),K("head").lastChild.before(S("div.tabs",{},Te()?[["Models",!1],["Table",!0]].map(([n,e])=>S("button.chip"+(ce.table===e?".on":""),{onclick:()=>{ce.table=e,$o()}},n)):S("span.small",{},"They turn, zoom and strip together"),S("i.grow"),ce.ids.length<gf()&&S("button",{onclick:()=>Jg(ce.ids.length)},"+  Add a cable"),S("button",{onclick:Ab},Te()?"Suggested":"Suggested comparisons"))),lt(K("cover"),S("div.strips"+(G.h<300?".row2":""),{},ce.ids.map((n,e)=>{let t=Wo(n),i=Math.min(Math.round(ce.target),t.Layers.length-1);return S("div.strip",{},S("button.stripname",{"data-k":"n"+e,"aria-label":`Cable ${mf(e)}: ${t.Short}. Change it`,onclick:()=>Jg(e)},S("b.mark",{},mf(e)),S("span",{},t.Short),Fe("open","tiny accent")),ce.ids.length>2&&S("button.square",{"aria-label":"Take away "+t.Short,onclick:()=>{ce.ids.splice(e,1),qo()}},Fe("clear")),S("p.nowat",{},i===0?t.Layers[0].Name:i>=t.Layers.length-1?"Down to the conductor":`Down to: ${Mn(t.Layers[i].Name)}`),S("p.dia",{},`\xD8 ${fs(te.cable[n].outerR*2)} mm`))}))),xf(),Qg(),ot()}function xf(){ce.std=G.standard;let n=(e,t,i,s)=>S("button"+(t==="go"?".main":t?".on":""),{"data-k":e,disabled:!i,onclick:s},e);lt(K("foot"),S("div.row.wrap",{},n("Put back",!1,ce.target>.5,()=>_r(ce.target-1)),n("Strip a layer","go",ce.target<Xo()-.5,()=>_r(ce.target+1)),n(ce.target>.5?"All back":"Strip all",!1,!0,()=>_r(ce.target>.5?0:Xo())),S("i.break"),["corner","front","side"].map((e,t)=>n(["Angled","Cut end","Side"][t],G.standard===e,!0,()=>wa(...Ea[e],e))),n(ce.scale?"Same scale":"Fit each",ce.scale,!0,()=>{ce.scale=!ce.scale,qo()})))}function Qg(){let n=ce.ids.length,e=ce.ids.map(s=>te.cable[s].compare),t=e[0].map(([,s],r)=>e.some(a=>a[r][1]!==s)),i=Math.max(...ce.ids.map(s=>Wo(s).Layers.length));lt(K("right"),S("div.tablehead",{},S("h2",{},`${t.filter(Boolean).length} of ${e[0].length} differ`),S("button"+(ce.only?".on":""),{"data-k":"only","aria-pressed":ce.only,onclick:()=>{ce.only=!ce.only,Qg()}},"Only differences")),S("div.scroll",{"data-scroll":"table",tabindex:-1},S("table.compare",{},S("thead",{},S("tr",{},ce.ids.map((s,r)=>S("th",{scope:"col"},S("a.btn",{href:nn(s),title:"Open it in the library"},`${mf(r)}  ${Wo(s).Short}`))))),e[0].map(([s],r)=>(!ce.only||t[r])&&S("tbody"+(t[r]?".differs":""),{},S("tr",{},S("th",{colspan:n,scope:"rowgroup"},s+(t[r]?"":"  (the same)"))),S("tr",{},e.map(a=>S("td",{},a[r][1])))))),S("h3.sec",{},"Layers, from the outside in"),S("div.layers",{style:`grid-template-columns:repeat(${n},minmax(0,1fr))`},Array.from({length:i},(s,r)=>ce.ids.map(a=>{let o=Wo(a),l=o.Layers[r];return l?S("div"+(r===Math.min(Math.round(ce.target),o.Layers.length-1)?".on":""),{},S("i.swatch",{style:`background:${fh(l.CoreColours?l.CoreColours[0]:l.Colour)}`}),l.Name):S("span")}))),S("p.note",{},"Typical dimensions, as the models are drawn; they vary between makers. Press a cable\u2019s name to open it in the library.")))}function e0(n,e){let t=K("dialog");t.className="pickdialog",t.replaceChildren(S("div.titlerow",{},S("h1",{},n),S("button",{onclick:()=>t.close()},"Cancel")),...e.flat(3)),t.showModal()}function Ab(){e0("Suggested comparisons",te.ideas.map(([n,e])=>S("button.wide",{onclick:t0(()=>{ce.ids=[...e],ce.target=ce.peel=0})},n)))}function Jg(n){let e;e0("Choose a cable",te.cables.map(t=>{let i=t.spec.Id,s=ce.ids.includes(i);return[e!==t.family&&S("h3.sec",{},e=t.family)||"",S("button.wide",{disabled:s,onclick:t0(()=>{ce.ids[n]=i})},t.spec.Short+(s?"   (shown)":""))]}))}var ce,mf,Eb,yA,gf,Xo,Wo,pt,Zn,_r,wa,Ea,Tb,t0,n0=Nt(()=>{vn();yn();Do();gs();ni();$i();Gs();ce={ids:[],cells:[],target:0,peel:0,scale:!0,only:!1,table:!1,home:[],fresh:!0},mf=n=>"ABC"[n],Eb=Math.tan(Math.PI/12),yA=Math.PI/180,gf=()=>Te()?2:3,Xo=()=>Math.max(0,...ce.cells.map(n=>n.n-1)),Wo=n=>te.cable[n].spec,pt={yaw:0,pitch:0,half:.1,pan:new N},Zn=new ls;Zn.layers.enableAll();_r=n=>{ce.target=Math.min(Xo(),Math.max(0,n)),$o()},wa=(n,e,t)=>{Yi(n,e,t),xf()},Ea={corner:[-48,20],front:[-90,0],side:[0,0]},Tb={key(n){let e={Escape:()=>Zt()," ":()=>_r(ce.target+1),Enter:()=>_r(ce.target+1),Backspace:()=>_r(ce.target-1),x:()=>_r(ce.target>.5?0:Xo()),1:()=>wa(...Ea.corner,"corner"),r:()=>wa(...Ea.corner,"corner"),f:()=>wa(...Ea.corner,"corner"),2:()=>wa(...Ea.front,"front"),3:()=>wa(...Ea.side,"side")}[n];return e?.(),!!e},modal:()=>K("dialog").open,turned:()=>{ce.std!==G.standard&&xf()},leave:jg,frame:()=>({at:new N,half:new N(.1,.1,.1)}),tick(n){if(ce.low!==G.h<300&&(ce.low=G.h<300,ce.fresh=!0,$o()),ce.was!==Te()&&(ce.was=Te(),ce.ids.length>gf()?qo():$o()),ce.peel===ce.target)return!1;ce.peel=Ct.matches?ce.target:qn(ce.peel,ce.target,n*Math.max(1.15,Math.abs(ce.target-ce.peel)*1.2));for(let e of ce.cells)e.setPeel(ce.peel);return!0},paint(n){let e=ce.fresh||Ct.matches?1:1-Math.exp(-n*9),t=ce.cells.length,i=6,s=G.h<300,r=s?G.h:(G.h-i*(t-1))/t,a=s?(G.w-i*(t-1))/t:G.w,o=[pt.yaw,pt.pitch,pt.half,pt.pan.x,pt.pan.y,pt.pan.z];pt.yaw+=(((G.yaw-pt.yaw)%360+540)%360-180)*(Ct.matches?1:1-Math.exp(-n*9)),pt.pitch+=(G.pitch-pt.pitch)*(Ct.matches?1:1-Math.exp(-n*9)),pt.pan.lerp(G.pan,e);let[l,c,h]=ri(pt.yaw,pt.pitch),d=ce.cells.map(p=>{let v=Math.abs(l.x)*p.length/2+Math.hypot(l.y,l.z)*p.R*1.2,f=Math.abs(c.x)*p.length/2+Math.hypot(c.y,c.z)*p.R*1.2;return Math.max(f/Math.max(.3,1-92/r),v/(Math.max(.3,1-40/a)*Math.max(.2,a/r)))}),u=Math.max(...d),g=u*G.zoom;return pt.half+=(g-pt.half)*e,ce.fresh=!1,On.yaw=pt.yaw,On.pitch=pt.pitch,On.dist=pt.half*G.h/r/Eb,Ot.setScissorTest(!0),Zn.quaternion.setFromRotationMatrix(new ft().makeBasis(l,c,h.clone().negate())),ce.cells.forEach((p,v)=>{let f=ce.scale?1:d[v]/u,m=s?v*(a+i):0,y=s?0:(t-1-v)*(r+i),C=pt.half*f,w=new N(p.length/2,0,0);ce.cells.forEach(R=>{R.root.visible=R===p}),p.cap.visible=h.x<.96,Zn.top=C,Zn.bottom=-C,Zn.right=C*a/r,Zn.left=-Zn.right,Zn.near=.05,Zn.far=4,Zn.position.copy(w).addScaledVector(pt.pan,f).addScaledVector(h,-1),Zn.updateProjectionMatrix(),Zn.updateMatrixWorld(),_t.look.copy(w),_t.update(pt.yaw,{at:w,half:new N(p.length/2,p.R,p.R)},1),Ot.shadowMap.needsUpdate=!0,Ot.setViewport(m,y,a,r),Ot.setScissor(m,y,a,r),_t.render(Zn,a,r)}),Ot.setScissorTest(!1),Ot.setViewport(0,0,G.w,G.h),[pt.yaw,pt.pitch,pt.half,pt.pan.x,pt.pan.y,pt.pan.z].some((p,v)=>Math.abs(p-o[v])>1e-5)}};t0=n=>()=>{K("dialog").close(),n(),qo()}});async function Oh(n){let e=await oa(n),t=new $t,i=e.flows.map(l=>({...l,lit:0,...jm(l),meshes:[]})),s=(e.pieces||[]).map(l=>({...l,meshes:[]})),r=[],a=[];for(let l of e.draw){if(l.flow!==void 0){let h=i[l.flow];for(let[d,u]of[[h.behind,1],[h.seen,2]]){let g=hr(e,l.d);g.material=d,g.renderOrder=u,g.castShadow=g.receiveShadow=!1,t.add(g),h.meshes.push(g)}continue}let c=hr(e,l.d);l.noShadow&&(c.castShadow=!1),(l.lamp||l.spark)&&(c.material=us(e.mats[l.d[1]].userData.finish),(l.lamp?r:a).push(c)),l.piece!==void 0&&s[l.piece].meshes.push(c),t.add(c)}let o=await Promise.all(e.kits.map(async l=>{let c=await ks.make(l.kit);c.root.position.copy($n(l.at)),c.root.quaternion.set(...l.turn),t.add(c.root),c.setApart(l.apart);for(let h of l.hidden)c.setLook(h,"hidden");if(l.piece>=0)for(let h of c.parts)s[l.piece].meshes.push(...h.meshes);return c}));return t.updateMatrixWorld(!0),t.traverse(l=>{(l.isMesh||l.isGroup)&&(l.matrixWorldAutoUpdate=!1)}),{...e,root:t,flows:i,pieces:s,lamps:r,spark:a,kits:o}}var _f=Nt(()=>{vn();yn();vh();Us()});async function r0([n]){let e=++vf;dn(Pb),document.title="The supply journey \xB7 Network Anatomy",Ii=!1,Je=n?Math.min(te.tour.length-1,Math.max(0,n|0)):Je>=te.tour.length-1?0:Je,Ra(),K("wait").hidden=!!Pi;try{Pi||=await Oh("supply")}catch{K("wait").hidden=!1,K("wait").textContent="The journey could not be loaded. Check the connection and try again.";return}e!==vf||document.body.dataset.mode!=="tour"||(K("wait").hidden=!0,_t.scene.add(Pi.root),Ra(),Aa(Je),Yn(14),Tn())}function Aa(n){Je=Math.min(te.tour.length-1,Math.max(0,n));let e=te.tour[Je];kh=0,Ri(Je===0&&G.w<G.h*1.1?122:e.Yaw,e.Pitch),Ci("#/tour/"+Je),Ra()}function a0(){Ii=!Ii,Ii&&Je>=te.tour.length-1&&Aa(0),kh=0,Ra()}function Ra(){let n=te.tour[Je],e=Te(),[t,i]=!e||!Je?[0,5]:Rb[Je]||[5,5],s=te.tour.length;K("head").replaceChildren(),K("right").replaceChildren(),lt(K("cover"),S("div.key",{},S("h1",{},"The supply journey"),Pi&&Cb.slice(t,i+1).map((a,o)=>S("p",{},S("i",{style:`background:${ph(Pi.colours[t+o])}`}),a))),S("button.close",{onclick:()=>Zt()},"Close"),ms("An illustration: not to scale."));let r=n.Owner&&S("span.tag",{style:`background:${n.Owner.startsWith("Network")||n.Part===0?"var(--deep)":n.Owner==="Energy supplier"?"var(--amber)":"var(--green)"}`},e?n.Short||n.Owner:"Belongs to: "+n.Owner);lt(K("foot"),S("div.tour",{},S("div.parts",{role:"group","aria-label":"Parts of the network"},te.tourParts.map((a,o)=>S("button.chip"+(n.Part===o?".on":""),{"data-k":"a"+o,onclick:()=>Ki(o?te.tour.findIndex(l=>l.Part===o):1)},a))),S("div.stops",{role:"group","aria-label":"Stops"},te.tour.map((a,o)=>S("button"+(o===Je?".on":o<Je?".done":""),{"data-k":"s"+o,title:a.Title,"aria-label":`Stop ${o}: ${a.Title}`,"aria-current":o===Je?"step":null,onclick:()=>Ki(o)}))),S("h2",{"aria-live":"polite"},(Je?`${Je}.  `:"")+n.Title),S("p.volts",{},r,S("span",{},n.Voltage)),S("p.tourtext",{"data-scroll":"t"+Je},n.Text),S("div.row.wrap",{},S("button",{"data-k":"back",disabled:!Je,onclick:()=>Ki(Je-1)},Fe("back"),"Back"),S("button.main.grow1",{"data-k":"next",onclick:()=>Ki(Je===s-1?0:Je+1)},Je===s-1?"Start again":["Next",Fe("shut")]),S("button"+(Ii?".on":""),{"data-k":"play",onclick:a0},Ii?"Pause":"Play"),mh(n.Links.slice(0,e?2:3))))),ot()}var Pi,Je,Ii,kh,i0,Ta,vf,Rb,Cb,Ki,Pb,s0,o0=Nt(()=>{vn();yn();_f();gs();ni();$i();Gs();Je=0,Ii=!1,kh=0,i0=0,Ta=0,vf=0,Rb=[[0,5],[0,0],[0,1],[1,1],[1,2],[2,3],[3,3],[3,3],[3,4],[4,4],[4,4],[4,5]],Cb=["400,000 V","132,000 V","33,000 V","11,000 V","400/230 V, three phase","230 V, one phase"];Ki=n=>{Ii=!1,Aa(n)};Pb={slow:1.5,deep:140,key(n){let e={Escape:()=>Zt()," ":()=>Ki(Je+1),Enter:()=>Ki(Je+1),PageDown:()=>Ki(Je+1),Backspace:()=>Ki(Je-1),PageUp:()=>Ki(Je-1),Home:()=>Ki(0),p:a0,r:()=>Aa(Je),f:()=>Aa(Je)}[n];return e?.(),!!e},modal:()=>K("dialog").open,leave(){Ii=!1,vf++,Pi?.root.removeFromParent(),K("wait").hidden=!0},frame:()=>Wi([te.tour[Je].Centre,te.tour[Je].Size]),ground:()=>Pi&&Wi(Pi.ground),insets:()=>({top:26,foot:26,left:20,right:20}),limit(){G.yaw=Math.min(256,Math.max(104,G.yaw)),G.pitch=Math.min(80,Math.max(-8,G.pitch))},tick(n){if(!Pi)return!1;Ii&&(kh+=n,kh>2.5+te.tour[Je].Text.length/24&&(Je>=te.tour.length-1?(Ii=!1,Ra()):Aa(Je+1)));let e=!Ct.matches||Ii;e&&(i0+=n);for(let t of Pi.flows){let i=Je===0||t.from<=Je?t.side?.22:Je===0||t.from===Je?1:.6:0;t.lit!==i&&(t.lit=Ct.matches?i:qn(t.lit,i,n*1.6),e=!0),t.u.lit.value=t.lit,t.u.phase.value=i0*t.speed/t.every%1;for(let s of t.meshes)s.visible=t.lit>0}Ta=qn(Ta,Je===0||Je===te.tour.length-1?1:0,n*1.6);for(let t of Pi.lamps){let i=.05+2.4*Ta;t.material.emissive.setRGB(i,.75*i,.4*i,gi),t.material.color.setRGB(.6+.4*Ta,.58+.27*Ta,.54+.06*Ta,Xt)}return s0!==Te()&&(s0=Te(),Ra()),e?"flow":!1}},s0=Te()});function zh(n,e,t){let i=te.earthing,s=(l,c)=>Math.hypot(l[0]-c[0],l[1]-c[1]),r=i.metBar;if(s(n,d0)<Math.max(2.2,t*.9))return"star";if(n[0]>=r[0]&&n[1]>=r[1]&&n[0]<=r[0]+r[2]&&n[1]<=r[1]+r[3]||s(n,u0(r))<t)return"met";for(let[l,c,h]of i.rods)if(h.includes(e)&&s(n,[c[0],c[1]+2.5])<Math.max(3.2,t))return l;let a=null,o=t;for(let l of i.wires)if(l.In.includes(e))for(let c=1;c<l.Path.length;c++){let h=c0(n,l.Path[c-1],l.Path[c]);h<o&&(o=h,a=l.Id)}return a||(i.boxes.find(l=>l.Id&&l.In.includes(e)&&n[0]>=l.Rect[0]&&n[1]>=l.Rect[1]&&n[0]<=l.Rect[0]+l.Rect[2]&&n[1]<=l.Rect[1]+l.Rect[3])?.Id??null)}function Ib(n,e){let t=te.earthing;if(n==="star")return d0;if(n==="met")return u0(t.metBar);if(n==="electrode")return[43.5,50];let i=t.boxes.find(a=>a.Id===n);if(i)return[i.Rect[0]+i.Rect[2]/2,i.Rect[1]+2];let s=t.wires.find(a=>a.Id===n&&a.In.includes(e));if(!s)return[50,30];let r=s.Path.length>>1;return[(s.Path[r-1][0]+s.Path[r][0])/2,(s.Path[r-1][1]+s.Path[r][1])/2]}function Vh(n,e,t,i,s){let r=te.earthing,a=.55,o=p=>p.In.includes(n),l=[],c=s?2.7:1.75,h=(p,v,f,m="",y="middle")=>l.push(`<text x="${p}" y="${v}" text-anchor="${y}" font-size="${c}" class="${m}">${f}</text>`),d=(p,v=.6)=>l.push(`<rect x="${p[0]-v}" y="${p[1]-v}" width="${p[2]+2*v}" height="${p[3]+2*v}" rx="1.2" fill="#19b8c7"/>`),u=(p,v,f,m="")=>l.push(`<polyline points="${l0(p)}" fill="none" stroke="${v}" stroke-width="${f}" ${m}/>`);l.push('<rect x="0" y="47" width="78" height="15" fill="#33291f"/><path d="M0 47H78" stroke="#598040" stroke-width=".4"/>');for(let p of r.boxes.filter(o)){let v=p.Rect;t&&t===p.Id&&d(v),l.push(`<rect x="${v[0]}" y="${v[1]}" width="${v[2]}" height="${v[3]}" rx=".8" fill="${p.Id==="appliance"&&e!=="Normal"?"#4a2527":"#202833"}" stroke="#3a4655" stroke-width=".25"/>`),h(v[0]+v[2]/2,p.Id==="pipes"?v[1]+v[3]/2+c/3:v[1]-1,s?p.Short:p.Name)}for(let p of r.wires.filter(o))t&&p.Id===t&&u(p.Path,"#19b8c7",a+1.3,'stroke-linejoin="round" stroke-linecap="round"');for(let p of r.wires.filter(o)){let v=p.Look,f=v==="Pen"?a*1.7:a;u(p.Path,{Line:"#c77838",Neutral:"#3373f2",Earth:"#33b340",Pen:"#3373f2",Plain:"#bfc7d1"}[v],f,'stroke-linecap="square"'),(v==="Earth"||v==="Pen")&&u(p.Path,v==="Pen"?"#33b340":"#f2d91a",f,'stroke-dasharray="1 1"')}for(let[p,[v,f],m]of r.rods)m.includes(n)&&(p===t&&p==="electrode"&&d([v-2.6,f,5.2,5]),l.push(`<path d="M${v} ${f}v2.4M${v-2.4} ${f+2.4}h4.8M${v-1.6} ${f+3.5}h3.2M${v-.8} ${f+4.6}h1.6" stroke="${p===t?"#fff":"#bfc7d1"}" stroke-width=".32" fill="none"/>`));for(let p=0;p<4;p++)l.push(`<circle cx="12.6" cy="${13.6+p*2}" r=".9" fill="none" stroke="#d5a36c" stroke-width=".3"/>`);t==="star"&&l.push('<circle cx="9" cy="22" r="1.9" fill="#19b8c7"/>'),l.push('<circle cx="9" cy="22" r="1.3" fill="#d5a36c"/><rect x="40.5" y="11.6" width="6" height="2.8" rx=".5" fill="#e8e4da"/><path d="M41 13H46" stroke="#c77838" stroke-width=".3"/>');let g=r.metBar;t==="met"&&d(g),l.push(`<rect x="${g[0]}" y="${g[1]}" width="${g[2]}" height="${g[3]}" rx=".5" fill="#b8923f"/>`+[0,1,2,3].map(p=>`<circle cx="${g[0]+g[2]*(.14+.24*p)}" cy="${g[1]+g[3]/2}" r=".5" fill="#6b5322"/>`).join("")),l.push('<path d="M91 13V22" stroke="#bfc7d1" stroke-width=".32"/><rect x="89.3" y="14.6" width="3.4" height="5.8" rx=".5" fill="#8d99a6"/>'),e==="BrokenPen"&&l.push('<rect x="21.4" y="20.9" width="3.2" height="2.2" fill="#171d25"/><path d="M22 20.6L24 23.4M22 23.4L24 20.6" stroke="#eb5240" stroke-width=".5"/>'),e==="Fault"&&l.push('<path d="M91 14V26.5" stroke="#eb5240" stroke-width=".4"/><circle class="throb" cx="91" cy="26.5" r="1" fill="#eb5240"/>');for(let[p,v]of r.systems.find(f=>f.id===n).cases.find(f=>f.id===e).currents){let f=[Bh.load,Bh.back,Bh.danger][p];for(let[m,y]of[["#171d25",1.15],[f,.85]])l.push(`<polyline class="run" points="${l0(v)}" fill="none" stroke="${m}" stroke-width="${y}" stroke-linecap="round" stroke-dasharray="0 4.5"/>`)}if(i){h(24,11.7,"L"),h(n==="TNCS"?34:24,20.7,n==="TNCS"?"PEN":"N"),n==="TNS"&&h(24,29.7,"PE"),h(62,40.6,"MET");let p=t&&r.items.find(v=>v.Id===t);if(p){let v=Ib(t,n),f=p.Name.length*c*.56+2,m=Math.min(100-f,Math.max(0,v[0]+1.5)),y=Math.max(0,v[1]-5.2);l.push(`<path d="M${v[0]} ${v[1]}L${m+1} ${y+c+1}" stroke="#19b8c7" stroke-width=".25"/><rect x="${m}" y="${y}" width="${f}" height="${c+1.3}" rx=".6" fill="#0e6f7b" stroke="#19b8c7" stroke-width=".15"/>`),h(m+f/2,y+c*.82+.5,p.Name,"named")}}return`<svg class="diagram" viewBox="-1 0 102 63" role="img" aria-label="${i?`Schematic of a ${r.systems.find(p=>p.id===n).name} supply`:"An earthing schematic"}">${l.join("")}</svg>`}function Hh(n,e){let t=n.getScreenCTM().inverse(),i=new DOMPoint(e.clientX,e.clientY).matrixTransform(t);return{p:[i.x,i.y],reach:Math.max(1.6,(e.pointerType==="touch"?18:10)*t.a)}}var Bh,c0,h0,u0,d0,l0,Ca,yf=Nt(()=>{yn();Bh={load:"#ff9e38",back:"#40bfff",danger:"#ff4033"},c0=(n,e,t)=>{let i=t[0]-e[0],s=t[1]-e[1],r=i*i+s*s,a=r?Math.min(1,Math.max(0,((n[0]-e[0])*i+(n[1]-e[1])*s)/r)):0;return Math.hypot(e[0]+i*a-n[0],e[1]+s*a-n[1])},h0=c0,u0=n=>[n[0]+n[2]/2,n[1]+n[3]/2],d0=[9,22],l0=n=>n.map(e=>e.join(",")).join(" ");Ca=Bh});async function _0([n]){let e=++Sf;dn(Lb),document.title="Earthing lab \xB7 Network Anatomy",Yo.includes(n)&&(xe.sys=n),Ef(),Ia(),K("wait").hidden=!!jt;try{jt||=await Oh("earthing")}catch{K("wait").hidden=!1,K("wait").textContent="The lab could not be loaded. Check the connection and try again.";return}e!==Sf||document.body.dataset.mode!=="earthing"||(K("wait").hidden=!0,_t.scene.add(jt.root),Gh=void 0,Ia(),Pa(),Yn(),Tn())}function Ef(){xe.now==="BrokenPen"&&xe.sys!=="TNCS"&&(xe.now="Normal"),xe.item&&!wf(xe.item)["In"+xe.sys]&&(xe.item=null),xe.view===2&&!xe.item&&(xe.item="met")}function Ws(n){let e={...xe};Object.assign(xe,n),Ef(),(xe.view!==e.view||xe.view===2&&xe.sys!==e.sys)&&Pa(),Ci("#/earthing/"+xe.sys),Ia()}function Wh(n){xe.item=n===xe.item&&xe.view!==2?null:n,xe.view===2&&(Ef(),Pa()),Ia()}function vr(n){let e=g0(),t=e.findIndex(i=>i.Id===xe.item);xe.item=e[t<0?n>0?0:e.length-1:(t+n+e.length)%e.length].Id,xe.view===2&&Pa(),Ia()}function Ia(){let n=Te(),e=x0(),t=g0(),i=e.cases.find(a=>a.id===xe.now),s=xe.item&&wf(xe.item),r={Normal:[[Ca.load,"Current out"],[Ca.back,"Current back"]],Fault:[[Ca.danger,"Fault current"]],BrokenPen:[[Ca.load,"Current out"],[Ca.danger,"Where it shouldn\u2019t be"]]}[xe.now];Ei("Earthing lab",n?["TN-C-S","TN-S","TT"]:["TN-C-S (PME)","TN-S","TT"],Yo.indexOf(xe.sys),a=>Ws({sys:Yo[a]}),()=>Zt()),K("gl").style.visibility=xe.view===0?"hidden":"",lt(K("cover"),xe.view===0&&S("div.sheet",{html:Vh(xe.sys,xe.now,xe.item,!0,n),onclick:a=>{let o=Hh(a.currentTarget.firstChild,a),l=zh(o.p,xe.sys,o.reach);(l||xe.item)&&Wh(l||xe.item)}}),S("div.key",{},r.map(([a,o])=>S("p",{},S("i",{style:`background:${a}`}),o))),xe.view===2&&[S("button.arrow",{"aria-label":"Previous part",onclick:()=>vr(-1)},Fe("back")),S("button.arrow.on",{"aria-label":"Next part",onclick:()=>vr(1)},Fe("shut"))],ms(xe.view===0?"Simplified, single phase.":n?"Not to scale.":"Not to scale. The supply\u2019s conductors are drawn apart; in the street they\u2019re one cable.")),lt(K("foot"),gh(["Schematic","Installation","Component"],xe.view,a=>Ws({view:a}))),ur("earth"+xe.sys+(Xs()?xe.item:""),Xs()?[S("p.small",{},`${t.indexOf(s)+1} of ${t.length}`),S("h2",{},s.Name),S("p",{},f0(s))]:[S("h2",{},e.long),S("p",{},e.summary)],S("h3.sec",{},"What\u2019s happening"),e.cases.map(a=>Po(null,a.name,a.text,a.id===xe.now,()=>Ws({now:a.id}))),i.figures&&qi("The figures",i.figures,".copper"),xe.now==="BrokenPen"&&qi("Stay safe","Tingles from taps or metal cases, or lights that go very bright or dim, can be signs. Don\u2019t touch the metalwork, and call 105 straight away.",".warm"),S("h3.sec",{},"What\u2019s in it"),t.map((a,o)=>Po(`${o+1}`,a.Name,xe.view===2?null:f0(a),a.Id===xe.item,()=>Wh(a.Id))),qi("What the letters mean",e.letters),S("p.note",{},"Written from public information from the network operators and the IET. The impedances are the usual highest figures, not guaranteed ones: a supply\u2019s own is found by measuring. Which system a property has depends on its supply.")),ot()}var xe,Yo,jt,Sf,Mf,Gh,bf,g0,wf,x0,f0,Xs,Pa,p0,Lb,m0,v0=Nt(()=>{vn();yn();_f();gs();ni();yf();Us();$i();Gs();xe={sys:"TNCS",now:"Normal",view:1,item:null},Yo=["TNCS","TNS","TT"],Sf=0,Mf=0,bf=()=>te.earthing,g0=()=>bf().items.filter(n=>n["In"+xe.sys]),wf=n=>bf().items.find(e=>e.Id===n),x0=()=>bf().systems.find(n=>n.id===xe.sys),f0=n=>n.About+(n[xe.sys]?" "+n[xe.sys]:""),Xs=()=>xe.view===2&&xe.item;Pa=()=>Ri(Xs()&&xe.item==="sourceearth"?176:Xs()?172:170,Xs()?9:13);p0=n=>{let[e,t,i]=jt.framing[n];return n==="earthing"&&xe.sys==="TT"?[[-.14,.2,-.1],[1.05,.75,.4],[-.3,.22,-.36]]:[e,t,i]},Lb={slow:2.2,get flat(){return xe.view===0},key(n){let e=x0().cases.map(i=>i.id),t={Escape:()=>Zt(),1:()=>Ws({view:0}),2:()=>Ws({view:1}),3:()=>Ws({view:2}),Tab:()=>{if(document.activeElement!==document.body)return!1;Ws({sys:Yo[(Yo.indexOf(xe.sys)+1)%3]})},x:()=>Ws({now:e[(e.indexOf(xe.now)+1)%e.length]})," ":()=>vr(1),Enter:()=>vr(1),PageDown:()=>vr(1),Backspace:()=>vr(-1),PageUp:()=>vr(-1),r:Pa,f:Pa}[n];return t?t()!==!1:!1},modal:()=>K("dialog").open,leave(){Sf++,jt?.root.removeFromParent(),K("wait").hidden=!0},frame(){return jt?Xs()?Wi(p0(xe.item)):Wi(jt.all):{at:new N,half:new N(1,1,1)}},ground:()=>jt&&Wi(jt.ground),insets:()=>({top:Te()?20:34,foot:Te()?20:34,left:Xs()?60:20,right:Xs()?60:20}),limit(){G.yaw=Math.min(256,Math.max(100,G.yaw)),G.pitch=Math.min(80,Math.max(-25,G.pitch))},tick(n){if(m0!==Te()&&(m0=Te(),Ia()),!jt||xe.view===0)return!1;Ct.matches||(Mf+=n);let e=xe.now==="BrokenPen",t=!Ct.matches;for(let s of jt.pieces)if(s.only){let r=s.only===xe.sys&&(e||!s.broken)&&!(e&&s.whole);for(let a of s.meshes)a.visible=r;s.off=!r}for(let s of jt.flows){let r=s.case===xe.now&&(!s.in||s.in===xe.sys),a=r?Ct.matches?1:qn(s.lit,1,n*2):0;a!==s.lit&&(t=!0),s.lit=s.u.lit.value=a,s.u.phase.value=Ct.matches?.3:Mf*s.speed/s.every%1;for(let o of s.meshes)o.visible=r}for(let s of jt.spark){s.visible=xe.now==="Fault";let r=1.6+1.2*Math.sin(Mf*9);s.material.emissive.setRGB(r,.3*r,.15*r,gi)}let i=xe.view===2?null:xe.item;if(i!==Gh){Gh=i;for(let s of jt.pieces)for(let r of s.meshes)r.userData.plain||=r.material,r.material=s.id===Gh?Jm(r.userData.plain,s.path?.15:.12,s.path?.8:.45):r.userData.plain;t=!0}return t?"flow":!1},press(n,e){if(xe.view===0||!jt)return;let t=null,i=wn?16:9;for(let s of jt.pieces)if(s.path&&!s.off)for(let r=1;r<s.path.length;r++){let a=kt($n(s.path[r-1])),o=kt($n(s.path[r]));if(!a.front||!o.front)continue;let l=h0([n,e],[a.x,a.y],[o.x,o.y]);l<i&&(i=l,t=s.id)}if(!t){let s=mr(n,e).ray,r=new xn,a=new N,o=1e9;for(let l of jt.pieces)if(!l.path&&!l.off)for(let c of l.meshes){if(!c.visible)continue;c.geometry.boundingBox||c.geometry.computeBoundingBox(),r.copy(c.geometry.boundingBox).applyMatrix4(c.matrixWorld);let h=r.getSize(a).lengthSq();h<o&&s.intersectsBox(r)&&(o=h,t=l.id)}}t&&(xe.view!==2||t!==xe.item)?Wh(t):!t&&xe.view===1&&xe.item&&Wh(xe.item)},over(){if(xe.view===0||!jt)return;let n=xe.item?!Te()||xe.view!==2?[xe.item]:[]:Te()?[]:["star","cutout","met","consumer","bonding",{TNCS:"pen",TNS:"sheath",TT:"electrode"}[xe.sys]];for(let e of n){let t=kt($n(p0(e)[2]));at.inside(t)&&at.name(e,t,wf(e).Name,e===xe.item)}}},m0=Te()});async function Pf(n){let e=await oa("fault-"+n),t=new $t;for(let i of["good","bad"]){let s=t[i]=new $t;s.add(...e[i].map(r=>hr(e,r))),t.add(s)}return t.good.visible=!1,t}async function M0([n]){dn(Nb);let e=te.faults.findIndex(t=>t.Id===n);await Nf(e<0?yr:e)}async function Nf(n){let e=++Af;yr=n,Jt=-1,ji=!1,Ci("#/faults/"+vs().Id),document.title=`${vs().Name} \xB7 Fault lab`,Xh(),K("wait").hidden=!1;let t;try{t=await Pf(vs().Id)}catch{K("wait").textContent="That model could not be loaded. Check the connection and try again.";return}e===Af&&(_s?.removeFromParent(),_s=t,_t.scene.add(t),t.updateMatrixWorld(!0),K("wait").hidden=!0,K("wait").textContent="Loading\u2026",Ri(172,14),Yn(),Tn())}function $s(n){Jt=n,n>=0&&(ji=!1),Ri(172,n<0?14:10),Xh()}function Xh(){let n=vs(),e=Te(),t=te.faults.length;Ei("Fault lab",e?null:te.faults.map(i=>i.Short),yr,Nf,()=>Zt()),e&&K("head").lastChild.before(S("div.stepper",{},S("button.square",{"aria-label":"Previous fault",onclick:()=>Zo(-1)},Fe("back")),S("strong",{},`${n.Short}  (${yr+1} of ${t})`),S("button.square",{"aria-label":"Next fault",onclick:()=>Zo(1)},Fe("shut")))),lt(K("cover"),ms(e?"An illustration.":"An illustration, made to show typical signs.")),lt(K("foot"),S("div.row",{},gh(["Damaged","Sound"],ji?1:0,i=>S0(i===1)),S("button",{"data-k":"closer",onclick:Rf},Jt<0?"Look closer":Jt+1<n.Spots.length?"Next place":"Whole view"),!e&&S("span.small.side",{},"Drag to turn it, scroll to zoom"))),ur("fault"+yr,S("h2",{},n.Name),S("p",{"aria-live":"polite"},ji?n.Sound:n.What),S("h3.sec",{},"Look closely at the damage"),n.Spots.map((i,s)=>Po(`${s+1}`,i.Name,i.Text,s===Jt,()=>$s(s===Jt?-1:s))),qi("Stay safe",n.Safety,".warm"),xh("What can cause it",n.Causes),xh("What it can lead to",n.Consequences),xh("How it\u2019s found",n.Found),S("h3.sec",{},"In the library"),mh(n.Links),S("p.note",{},"For recognising damage only. It doesn\u2019t say how to open, test or repair anything. Guidance follows the HSE, the network operators and the fire services.")),ot()}var Tf,Cf,If,Lf,yr,Jt,ji,_s,Af,vs,S0,Rf,Zo,Nb,y0,Df=Nt(()=>{vn();yn();gs();ni();$i();Gs();Tf=(n,e,t)=>new N(n,e,t),Cf=(n,e)=>({at:Tf(...n),half:Tf(...e).multiplyScalar(.5)});If=n=>Cf([0,n.Height>n.Width?.06:0,0],[n.Width,n.Height,.04]),Lf=n=>Cf([0,(n.Height>n.Width?-.035:-n.Height*.62)+.02,0],[n.Width,.04,.09]),yr=0,Jt=-1,ji=!1,Af=0,vs=()=>te.faults[yr];S0=n=>{ji=n,n&&Jt>=0&&$s(-1),Xh()},Rf=()=>$s(Jt+1<vs().Spots.length?Jt+1:-1),Zo=n=>Nf((yr+n+te.faults.length)%te.faults.length),Nb={slow:2.2,modal:()=>K("dialog").open,leave(){Af++,_s?.removeFromParent(),_s=null,K("wait").hidden=!0},key(n,e){let t=vs().Spots.length,i={Escape:()=>Jt>=0?$s(-1):Zt(),PageDown:()=>Zo(1),Tab:()=>{if(document.activeElement!==document.body)return!1;Zo(e.shiftKey?-1:1)},PageUp:()=>Zo(-1)," ":Rf,Enter:Rf,Backspace:()=>$s(Jt<0?t-1:Jt-1),x:()=>S0(!ji),r:()=>$s(Jt),f:()=>$s(Jt)}[n];return i?i()!==!1:!1},frame(){let n=vs(),e=n.Spots[Jt];return e?Cf([e.X,e.Y,e.Z],[e.Size*1.5,e.Size,e.Size*.3]):If(n)},ground:()=>Lf(vs()),insets:()=>({top:34,foot:34,left:24,right:24}),limit(){G.yaw=Math.min(300,Math.max(60,G.yaw)),G.pitch=Math.min(80,Math.max(-25,G.pitch))},tick(){return y0!==Te()&&(y0=Te(),Xh()),_s&&_s.good.visible!==ji?(_s.good.visible=ji,_s.bad.visible=!ji,!0):!1},over(){if(ji||!_s)return;let n=vs().Spots,e=n.reduce((i,s)=>i+s.Y,0)/n.length,t=[];n.forEach((i,s)=>{let r=kt(Tf(i.X,i.Y,i.Z));if(!at.inside(r)||Jt>=0&&Jt!==s)return;let a;for(let l=0;l<4;l++){let c=(s+l)%2,h=i.Y>=e==l<2;if(a={x:r.x+(c?-36:36),y:Math.min(G.h-44,Math.max(18,r.y+(h?-44:44)))},!t.some(d=>Math.abs(d.x-a.x)<34&&Math.abs(d.y-a.y)<34))break}t.push(a),at.line(r,a),at.dot(r,"dot",3),at.tag("s"+s,a.x-14,a.y-14,"pin"+(s===Jt?" lit":""),`${s+1}`,()=>$s(s===Jt?-1:s)).setAttribute("aria-label",i.Name)})}},y0=Te()});function A0([n]){dn(P0),Db();let e=te.lessons.find(t=>t.Id===n);if(e)return qh(e);oe.level=Math.max(0,[0,1,2].findIndex(t=>te.lessons.some(i=>i.Level===t&&li(i)<0))),$h()}function kf(){Jo++,Ee.cable?.dispose(),Ee.kit?.dispose(),Ee.a?.dispose(),Ee.b?.dispose(),Ee.fault?.removeFromParent(),Ee={},oe.hover=-1,K("wait").hidden=!0}function $h(){kf(),oe.lesson=null,oe.over=oe.reset=!1,Ci("#/learn"),document.title="Learning mode \xB7 Network Anatomy",ys()}function qh(n){oe.lesson=n,oe.right=0,oe.over=!1,oe.fresh=[],Ci("#/learn/"+n.Id),document.title=`${n.Name} \xB7 Learning mode`,R0(0)}async function R0(n){kf(),Object.assign(oe,{i:n,pick:-1,misses:0,done:!1,ok:!1,say:null});let e=Qi(),t=Jo;if(ys(),Mr())return;K("wait").hidden=!1;let i=172,s=14;try{if(e.Kind==="Fault"){let r=te.fault[e.Model],a=await Pf(e.Model);if(t!==Jo)return;Ee={fault:a,info:r},_t.scene.add(a),a.updateMatrixWorld(!0)}else if(e.Kind==="Compare"){let r=te.cable[e.Model].outerR/1e3,a=te.cable[e.Second].outerR/1e3,o=Math.max(r,a),l=Math.max(.3,o*9),c=(r+a)*.5+o*.45,h=(d,u)=>{let g=te.cable[d].spec.Layers.length,p=new si(d,l,(l-o*1.6)/Math.max(5,g-1));return p.cap.visible=!1,p.root.position.y=u,p.setPeel(g-1),_t.scene.add(p.root),p.root.updateMatrixWorld(!0),p};Ee={a:h(e.Model,c),b:h(e.Second,-c),len:l,r:o,gap:c},[i,s]=[-38,12]}else if(te.cable[e.Model]){let r=new si(e.Model);Ee={cable:r,ground:null},r.setPeel(e.Whole?0:r.n-1),_t.scene.add(r.root),r.root.updateMatrixWorld(!0),[i,s]=[-48,20]}else{let r=await ks.make(e.Model);if(t!==Jo)return;let a=te.item[e.Model];Ee={kit:r},r.setApart(e.Whole?0:r.count),_t.scene.add(r.root),r.root.updateMatrixWorld(!0),[i,s]=[a.ViewYaw,a.ViewPitch]}}catch{t===Jo&&(K("wait").textContent="That model could not be loaded. Check the connection and try again.");return}K("wait").hidden=!0,K("wait").textContent="Loading\u2026",Ri(i,s),Yn(),Tn(),ys()}function Ko(n){let e=Qi();oe.done||oe.over||!e.Options||n>=e.Options.length||(oe.pick=n,Ff(n===e.Answer,n===e.Answer?"That\u2019s right.":"Not that one."))}function Ff(n,e,t){oe.done=!0,oe.ok=n||!!t,oe.say=e,n&&oe.right++,oe.hover=-1,ys(),K("right").querySelector(".go")?.scrollIntoView({block:"nearest"})}function C0(n,e,t){if(oe.done||oe.over)return;if(n===Qi().Target)return Ff(oe.misses===0,"That\u2019s right.",!0);oe.misses++;let i=`That\u2019s the ${Mn(e)}. ${t}`;oe.misses>=3?Ff(!1,i):(oe.say=i,ys())}function Of(){if(!oe.done||oe.over)return;if(oe.i+1<oe.lesson.Tasks.length)return R0(oe.i+1);let n=te.milestones.map((e,t)=>La(t));oe.right>li(oe.lesson)&&(Na[oe.lesson.Id]=oe.right,T0()),oe.fresh=te.milestones.filter((e,t)=>La(t)&&!n[t]),oe.over=!0,ys()}function ys(){let n=oe.lesson;if(document.body.classList.toggle("whole",!n),K("gl").style.visibility=Mr()?"hidden":"",K("foot").replaceChildren(),!n)return Fb(Zt);K("panel").replaceChildren();let e=Qi(),t=n.Tasks.length;if(Ei(n.Name,null,0,null,Zt),K("head").lastChild.before(S("div.progress",{role:"img","aria-label":`Question ${oe.i+1} of ${t}`},n.Tasks.map((i,s)=>S("i"+(s<oe.i||s===oe.i&&oe.done?".done":s===oe.i?".now":""))),S("span",{},`${oe.i+1} of ${t}`))),lt(K("cover"),Mr()&&S("div.sheet",{html:Vh(e.System,e.Case,oe.done?e.Target:null,oe.done,Te()),onclick:i=>{if(e.Kind!=="TapEarth"||oe.done)return;let s=Hh(i.currentTarget.firstChild,i),r=zh(s.p,e.System,s.reach);if(r){let a=Ub(r);C0(r,a.Name,a.About+(a[e.System]?" "+a[e.System]:""))}}}),Mr()?ms("Simplified, single phase."):e.Kind==="Compare"&&ms("Both to the same scale.")),oe.over){let i=Uf(n,oe.right),s=te.lessons[te.lessons.indexOf(n)+1];ur("over",S("h2",{},"Lesson finished"),Fd(i),S("p",{},`${oe.right} of ${t} right first time.`+(i===3?" Full marks.":" Get them all for three stars.")),oe.fresh.map(r=>qi("Milestone: "+r.Name,r.About+".",".copper")),s&&S("button.main.wide.go",{onclick:()=>qh(s)},"Next lesson: "+s.Name),S("button.wide",{onclick:()=>qh(n)},"Do this one again"),S("button.wide",{onclick:$h},"All lessons"))}else ur(`${n.Id}${oe.i}${oe.done}`,S("h2",{},e.Ask),!e.Options&&!oe.done&&S("p.small",{},`${ai()} it ${Mr()?"on the diagram.":"on the model. Drag to turn it."}`),e.Options&&S("div.options",{},e.Options.map((i,s)=>S("button.option"+(oe.done&&s===e.Answer?".right":oe.done&&s===oe.pick?".wrong":""),{"data-k":"o"+s,disabled:oe.done,onclick:()=>Ko(s)},S("b.mark",{},`${s+1}`),S("span",{},i)))),S("div",{"aria-live":"polite"},oe.done?qi(oe.ok?oe.misses?"Found it":"That\u2019s right":"Not quite",(oe.ok||e.Options?"":oe.say+" It\u2019s lit up for you now. ")+e.Why,oe.ok?".ok":".warm"):oe.say&&qi("Not that one: try again",oe.say,".warm")),oe.done&&S("button.main.wide.go",{"data-k":"next",onclick:Of},oe.i+1<t?["Next",Fe("shut")]:"Finish"),S("button.link",{onclick:$h},"All lessons"));ot()}function Fb(n){let e=te.lessons,t=e.filter(r=>li(r)>=0).length,i=e.reduce((r,a)=>r+Uf(a,li(a)),0),s=e.length*3;Ei("Learning mode",te.levels,oe.level,r=>{oe.level=r,oe.reset=!1,ys()},n),K("cover").replaceChildren(),K("right").replaceChildren(),lt(K("panel"),S("div.lessons",{},S("p",{},"Learn on the models themselves: find the layer, name the part, read the diagram. A wrong answer is always explained."),S("div.total",{},S("progress",{value:i,max:s,"aria-label":"Stars earned"}),S("span",{},`${t} of ${e.length} lessons, ${i} of ${s} stars`)),S("div.grid",{},e.filter(r=>r.Level===oe.level).map(r=>S("button.lesson",{"data-k":r.Id,onclick:()=>qh(r)},S("h3",{},r.Name),S("p",{},r.About),S("span.best",{},Fd(Uf(r,li(r))),li(r)<0?`${r.Tasks.length} tasks`:`Best: ${li(r)} of ${r.Tasks.length}`),S("strong",{},li(r)<0?"Start":"Do it again")))),S("h3.sec",{},"Milestones"),S("div.grid",{},te.milestones.map((r,a)=>S("div.milestone"+(La(a)?".got":""),{},Fe(La(a)?"starOn":"star",La(a)?"gold":""),S("span",{},r.Name,S("small",{},La(a)?"Earned":r.About))))),S("p.note",{},"Your progress is kept on this device only."),t>0&&S("button.link",{"data-k":"reset",onclick:()=>{oe.reset&&(Na={},T0()),oe.reset=!oe.reset,ys()}},oe.reset?"Clear all my progress? Press again to confirm":"Clear my progress")))}var E0,oe,Na,Ee,Jo,Db,T0,li,Uf,La,Qi,Mr,Ub,b0,P0,w0,I0=Nt(()=>{vn();yn();vh();Do();Df();gs();ni();yf();$i();Gs();E0="NetworkAnatomy.Learning",oe={lesson:null,i:0,pick:-1,misses:0,right:0,done:!1,ok:!1,say:null,over:!1,level:0,reset:!1,fresh:[],hover:-1},Ee={},Jo=0,Db=()=>{Na={};for(let n of Fs.get(E0).split(",")){let[e,t]=n.split(":");te.lessons.some(i=>i.Id===e)&&t>=0&&(Na[e]=+t)}},T0=()=>Fs.set(E0,Object.entries(Na).map(n=>n.join(":")).join(",")),li=n=>Na[n.Id]??-1,Uf=(n,e)=>{let t=n.Tasks.length;return e<0?0:e>=t?3:e*4>=t*3?2:1},La=n=>{let e=te.lessons;return[e.some(t=>li(t)>=0),e.some(t=>li(t)>=t.Tasks.length),...[0,1,2].map(t=>e.filter(i=>i.Level===t).every(i=>li(i)>=0)),e.every(t=>li(t)>=t.Tasks.length)][n]},Qi=()=>oe.lesson.Tasks[oe.i],Mr=()=>!oe.lesson||/Earth/.test(Qi().Kind),Ub=n=>te.earthing.items.find(e=>e.Id===n);b0=()=>{let n=Qi();return n.Target?Ee.cable?Ee.cable.spec.Layers.findIndex(e=>e.Name===n.Target):Ee.kit?Ee.kit.parts.findIndex(e=>e.group===n.Target):-1:-1};P0={slow:2.2,get flat(){return Mr()},modal:()=>K("dialog").open,leave(){kf(),oe.lesson=null,K("panel").replaceChildren()},key(n){let e={Escape:()=>oe.lesson?$h():Zt(),...oe.lesson&&{" ":Of,Enter:Of,1:()=>Ko(0),2:()=>Ko(1),3:()=>Ko(2),r:()=>Ri(G.fitYaw,G.fitPitch),f:()=>Ri(G.fitYaw,G.fitPitch)}}[n];return e?.(),!!e},frame(){let n=(e,t,i)=>new N(e,t,i);if(Ee.fault)return If(Ee.info);if(Ee.a){let e=Ee.gap+Ee.a.R,t=-Ee.gap-Ee.b.R;return{at:n(Ee.len/2,(e+t)/2,0),half:n(Ee.len/2,(e-t)/2,Ee.r)}}if(Ee.cable){let e=Ee.cable,t=Math.min(1,e.peel)*(e.n-1)*e.step+Math.min(.16,Math.max(.07,e.R*6));return{at:n(t/2,0,0),half:n(t/2,e.R,e.R)}}return Ee.kit?Ee.kit.apart>1?Ee.kit.frame:Ee.kit.unit:{at:n(0,0,0),half:n(.1,.1,.1)}},ground(){if(Ee.fault)return Lf(Ee.info);if(Ee.a)return{at:new N(Ee.len/2,-Ee.gap-Ee.b.R+.02,0),half:new N(Ee.len/2,.02,Ee.r)};if(Ee.kit){let n=P0.frame(),e=n.at.y+n.half.y,t=Math.min(Ee.kit.foot,e-.01);return{at:new N(n.at.x,(e+t)/2,n.at.z),half:new N(n.half.x,(e-t)/2,n.half.z)}}},insets:()=>({top:Te()?30:60,foot:34,left:30,right:30}),limit(){G.pitch=Math.min(80,Math.max(-25,G.pitch))},tick(){if(w0!==Te()&&(w0=Te(),ys()),!oe.lesson)return!1;let n=oe.done?b0():Qi().Kind==="Tap"&&!oe.over?oe.hover:-1,e=Ee.lit;return Ee.lit=n,Ee.cable?.light(n),Ee.kit?.light(n>=0?Ee.kit.parts[n].group:null),e!==n},hover(n,e){if(!oe.lesson||oe.done||Qi().Kind!=="Tap"||!(Ee.cable||Ee.kit))return!1;let t=n<0?-1:(Ee.cable||Ee.kit).pick(mr(n,e)),i=oe.hover;return oe.hover=t,t!==i},press(n,e){if(!oe.lesson||oe.over||oe.done)return;let t=Qi();if(t.Kind==="Compare"&&Ee.a){let a=kt(Ee.a.root.position.clone().setX(Ee.len/2)).y,o=kt(Ee.b.root.position.clone().setX(Ee.len/2)).y;Math.min(Math.abs(e-a),Math.abs(e-o))<Math.abs(a-o)/2&&Ko(Math.abs(e-a)<Math.abs(e-o)?0:1);return}if(t.Kind!=="Tap"||!(Ee.cable||Ee.kit))return;let i=(Ee.cable||Ee.kit).pick(mr(n,e));if(i<0)return;let s=Ee.cable?Ee.cable.spec.Layers[i]:Ee.kit.parts[i],r=Ee.cable?s.Name:s.group;C0(r,r,Ee.cable?s.About:s.about)},over(){if(Mr())return;let n=Qi();if(n.Kind==="Pin"||oe.done&&n.Kind==="Tap"){let e=b0();if(e<0)return;let t=kt(Ee.cable?Ee.cable.bared(e,G.now.position):Ee.kit.centre(e));if(oe.done)return at.name("t",t,n.Target,!0);let i={x:t.x+30,y:t.y-52};at.line(t,i),at.dot(t,"dot lit",5),at.tag("q",i.x-15,i.y-15,"pin big","?")}if(Ee.a)for(let[e,t]of[[Ee.a,"A"],[Ee.b,"B"]]){let i=kt(new N(Ee.len*.96,e.root.position.y+e.R,0));at.tag(t,Math.min(G.w-36,Math.max(4,i.x-16)),Math.min(G.h-36,Math.max(4,i.y-34)),"pin big",t)}}},w0=Te()});function L0(){dn(Bb),document.title="How electricity works \xB7 Network Anatomy",document.body.classList.add("whole"),K("gl").style.visibility="hidden",el=Math.min(760,innerWidth)-48,N0(),K("panel").scrollTop=0,ot()}function N0(){Ei("How electricity works",null,0,null,()=>Zt()),lt(K("panel"),S("article.essay",{},S("p.small",{},zb),Ob.map(([n,e,t])=>{let i=t&&kb[t](el);return[S("h2",{},n),S("p",{},e),i&&S("figure",{},S("div",{html:`<svg viewBox="0 0 ${el} ${i[0]}" role="img" aria-label="${i[3]}">${i[1]}</svg>`}),i[2].length>0&&S("figcaption",{},i[2].map(([s,r])=>S("span",{},S("i",{style:`background:${r}`}),s))))]}),S("p.note",{},Vb)))}var Ob,Ms,Da,qs,jo,Fa,Yh,Ua,Ut,An,Zh,Qo,Jh,Kh,kb,Bb,el,zb,Vb,D0=Nt(()=>{ni();gs();$i();Ob=[["Voltage, current and power",'Voltage (volts, V) is the push that drives electricity round a circuit; current (amps, A) is how much flows. Every conductor resists the flow a little (its resistance, in ohms). Power, the rate energy is used, is voltage times current: a 3 kW kettle on 230 V draws about 13 A. Energy is power over time: that kettle for 20 minutes uses 1 kWh, one "unit" on a bill.',""],["Alternating current and three phases","The supply is alternating current: the voltage swings positive and negative 50 times a second (50 Hz). 230 V is its effective value; the peaks reach about 325 V. The network carries three phases, each a third of a cycle behind the last. Between a phase and neutral there are 230 V; between two phases, 400 V. Houses usually take one phase, and the services along a street are shared out across all three so the load stays balanced: when it is, the currents cancel in the neutral.","phases"],["Why the voltage is stepped up","Power lost as heat in a cable goes with the square of the current. Carrying the same power at a higher voltage needs far less current, so far less is lost: that's why power is moved long distances at 400 kV or 132 kV and only stepped down to 400/230 V in the last few hundred metres to the property.","current"],["Heat: what limits a cable or a transformer","Current heats the conductor, and the heat has to escape through the insulation into the ground or the air. Each cable has a maximum conductor temperature (90 \xB0C for XLPE, the insulation in Waveform; 70 \xB0C for PVC), and its current rating is the current that keeps it there. That rating depends on how easily the heat gets away: a cable in a duct, deep in dry ground or bunched with others is rated lower. Because heating goes with the square of the current, a 25% overload makes about 56% more heat. Transformers are the same: their windings and oil warm up with load, and their size (in kVA) is what they can carry without overheating; their large mass means they can ride a short peak.","heat"],["Load through the day, and diversity",`Homes don't all use their peak at once, so a main is sized for the street's combined ("after diversity") demand, not every house's maximum added up. The peak comes on winter evenings. Heat pumps and EV chargers add a lot of load, and they're less diverse: on a cold evening many run at the same time, and EVs often charge together after people get home. That can push a main or a substation past its rating.`,"day"],["Voltage along a main","Current flowing along a cable loses a little voltage on the way, so the voltage falls towards the end of a main, most of all at the evening peak. Rooftop solar on a sunny, quiet day does the reverse: it pushes current back up the main and raises the voltage. The supply to a house must stay within 230 V +10% / -6% (253 V to 216.2 V, from the ESQCR), so voltage can limit a long main before heat does. The substation transformer's taps set the starting voltage.","voltage"],["Thermal reinforcement","When a cable or transformer would run hotter than its rating (or the voltage would go out of limits) the network is reinforced. Typical ways: swap the substation transformer for a larger one; lay a larger cable, or a second one, and split the load between them; add a new substation and feed part of the area from it; move services between phases to balance the load; or move load between substations at link boxes and pillars. Increasingly, networks also use flexibility: paying customers to shift demand, or smart EV charging, to keep the peak below the rating instead of digging.",""],["Fault level","If a phase touches neutral, earth or another phase, a very large current flows: the fault current. All that limits it is the impedance of everything between the fault and the source: the transformer, and every metre of cable. So it's highest at the substation's LV board, where it can be tens of thousands of amps, and falls away along the main. The fault level is the largest current that could flow at a point (its prospective fault current). For a single-phase house supply, networks are designed for at most 16 kA at the cut-out.","fault"],["Why fault level matters both ways","Too high: every fuse, switch and circuit breaker must be able to break the largest fault current safely, and cables and joints must survive the forces and heat until it clears. Adding generation (solar farms, batteries, large motors) or joining networks together raises fault levels, and where they'd exceed equipment ratings the network has to be reinforced or the fault current limited. Too low: at the end of a long main the fault current may be small, so a fuse takes longer to blow; the cable's impedance has to be kept low enough that a fault still clears quickly. That's one reason long rural mains get larger cables or extra substations.",""],["Overhead lines","A bare overhead conductor is cooled by the air and the wind, so it can carry more current than a buried cable of the same size, but it's exposed. Most faults on overhead lines are transient: a branch blown against the line, a bird, or a lightning surge flashing over an insulator. Once the current is cut for a moment the cause has often gone, so lines are protected by auto-reclosers that open and then try again, and stay open only if the fault is still there. Heat matters here too: a conductor expands as it warms, so a heavily loaded line on a hot, still day sags lower. Lines must stay above legal minimum heights (set in the ESQCR) and clear of trees, so sag is one of the things that limits how much an overhead line can carry, and trees near lines are cut back regularly.","sag"]],Ms="#eb5240",Da="#f29e33",qs="#4db3f2",jo="#4dc766",Fa="#bfc7d1",Yh=["#c77838","#ebebeb","#8c949e"],Ua=(n,e,t=2.5)=>`<polyline points="${n.map(i=>i.map(s=>s.toFixed(1)).join()).join(" ")}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linejoin="round"/>`,Ut=(n,e,t,i="middle")=>`<text x="${n}" y="${e}" text-anchor="${i}">${t}</text>`,An=(n,e,t,i,s,r=1,a="")=>`<path d="M${n} ${e}L${t} ${i}" stroke="${s}" stroke-width="${r}" ${a&&`stroke-dasharray="${a}"`}/>`,Zh=(n,e,t,i,s)=>`<rect x="${n}" y="${e}" width="${t}" height="${i}" fill="${s}" rx="2"/>`,Qo=(n,e)=>Array.from({length:n+1},(t,i)=>e(i/n)),Jh=(n,e,t,i)=>An(n,e,n,i,Fa,1.5)+An(n,i,n+t,i,Fa,1.5),Kh="#ffffff18",kb={phases(n){let t=n-64-16,i=14,s=164,r=(i+s)/2,a=(s-i)/2-4;return[190,An(64,r,64+t,r,Kh)+Jh(64,i,t,s)+Ut(58,i+10,"+325 V","end")+Ut(58,r+4,"0 V","end")+Ut(58,s-2,"-325 V","end")+[0,1,2].map(o=>Ua(Qo(160,l=>[64+l*t,r-a*Math.sin(4*Math.PI*l-o*2*Math.PI/3)]),Yh[o],2)).join("")+An(64+t/2,s-4,64+t/2,s+4,Fa,1.5)+Ut(64+t/2,s+19,"20 ms")+Ut(64+t,s+19,"40 ms","end"),[["L1 (brown)",Yh[0]],["L2 (black, drawn white)",Yh[1]],["L3 (grey)",Yh[2]]],"Three phases of alternating voltage over two cycles, each a third of a cycle behind the last."]},current(n){let t=n-70-76;return[156,An(70,8,70,136,Fa,1.5)+[["400 V",1443],["11 kV",52],["33 kV",17.5],["132 kV",4.4]].map(([i,s],r)=>{let a=14+r*31,o=Math.max(3,t*s/1443);return Zh(71,a,o,19,r?qs:Da)+Ut(62,a+14,i,"end")+Ut(70+o+8,a+14,`${s>=100?Math.round(s):s} A`,"start")}).join("")+Ut(n/2,152,"Current to carry 1 MW (illustrative)"),[],"The current to carry one megawatt: 1443 amps at 400 volts, 52 at 11 kV, 17.5 at 33 kV and 4.4 at 132 kV."]},heat(n){let t=n-62-14,i=14,s=166,r=o=>s-(s-i)*o/140,a=t/4;return[190,[0,30,60,90,120].map(o=>An(62,r(o),62+t,r(o),Kh)+Ut(56,r(o)+4,`${o} \xB0C`,"end")).join("")+Jh(62,i,t,s)+[.5,.75,1,1.25].map((o,l)=>{let c=15+75*o*o;return Zh(62+a*(l+.25),r(c),a/2,s-r(c),c>90.5?Ms:c>70?Da:qs)+Ut(62+a*(l+.5),r(c)-6,`${Math.round(c)} \xB0C`)+Ut(62+a*(l+.5),s+18,`${o*100}%${n>480?" load":""}`)}).join("")+An(62,r(90),62+t,r(90),Ms,2,"6 4")+Ut(68,r(90)-6,"XLPE limit 90 \xB0C","start"),[],"Conductor temperature rises with the square of the load: past 100% load it goes over the 90 \xB0C limit for XLPE."]},day(n){let t=n-52-22,i=14,s=180,r=p=>s-(s-i)*Math.min(p,1.5)/1.5,a=(p,v,f)=>Math.exp(-((p-v)**2)/(2*f*f)),o=p=>.3+.2*a(p,8,1.5)+.12*a(p,13,3)+.5*a(p,18.3,2),l=p=>o(p)*1.25+.22*a(p,7.5,2)+.45*a(p,20,2.3)+.25*a(p,2,2.5)+.25*a(p,26,2.5),c=p=>Qo(96,v=>[52+v*t,r(p(v*24))]),h=c(l),d=Qo(96,p=>l(p*24)>1),u=d.indexOf(!0),g=d.lastIndexOf(!0);return[206,[.5,1].map(p=>An(52,r(p),52+t,r(p),Kh)+Ut(46,r(p)+4,`${p*100}%`,"end")).join("")+Jh(52,i,t,s)+An(52,r(1),52+t,r(1),Ms,2,"6 4")+Ut(58,r(1)-6,"Rating of the main","start")+Ua(c(o),qs)+Ua(h,Da)+Ua(h.slice(u,g+1),Ms)+[0,6,12,18,24].map(p=>Ut(52+t*p/24,s+19,`${`${p}`.padStart(2,0)}:00`)).join(""),[["Today",qs],["With heat pumps and EVs",Da],["Over the rating",Ms]],"A street\u2019s load through a winter day. With heat pumps and electric cars the evening peak goes over the main\u2019s rating."]},voltage(n){let t=n-56-14,i=14,s=174,r=a=>s-(s-i)*(a-205)/57;return[198,`<rect x="56" y="${r(253)}" width="${t}" height="${r(216.2)-r(253)}" fill="${jo}" opacity=".12"/>`+[[253,"253 V"],[216.2,"216 V"]].map(([a,o])=>An(56,r(a),56+t,r(a),jo,1.5)+Ut(50,r(a)+4,o,"end")).join("")+An(56,r(230),56+t,r(230),Kh)+Ut(50,r(230)+4,"230 V","end")+Jh(56,i,t,s)+[[241,qs],[214,Ms],[255,Da]].map(([a,o])=>Ua(Qo(40,l=>[56+l*t,r(244+(a-244)*(2*l-l*l))]),o)).join("")+Ut(36,s+19,"Substation","start")+Ut(56+t,s+19,"End of the main","end"),[["Light load",qs],["Winter evening peak",Ms],["Sunny day, lots of solar",Da],["Legal range",jo]],"Voltage along a main: it falls at the evening peak and rises on a sunny day with lots of solar, and can leave the legal range either way."]},fault(n){let t=(n-24)/3,i=n<480;return[i?186:168,An(12,142,n-12,142,Fa,1.5)+[["At the substation\u2019s LV board","tens of kA",1,"#eb5240",["At the","substation\u2019s","LV board"]],["Partway along the main","a few kA",.3,"#7c96bd",["Partway along","the main"]],["End of a long main","about 1 kA",.06,"#57ade7",["End of a","long main"]]].map(([s,r,a,o,l],c)=>{let h=12+t*c,d=Math.max(4,104*a);return Zh(h+t*.3,142-d,t*.4,d,o)+Ut(h+t/2,142-d-7,r)+(i?l.map((u,g)=>Ut(h+t/2,158+g*14,u)).join(""):Ut(h+t/2,160,s))}).join(""),[],"Fault current is highest at the substation, tens of kiloamps, and falls away along the main to about one kiloamp at the end of a long one."]},sag(n){let s=n-40,r=124;return[152,An(8,140,n-8,140,"#735938",3)+[40,s].map(a=>Zh(a-4,16,8,r,"#664729")+An(a-22,22,a+22,22,Fa,3)).join("")+An(50,140-r*.32,s-10,140-r*.32,jo,2,"6 4")+[[.22,qs],[.52,Ms]].map(([a,o])=>Ua(Qo(60,l=>[40+(s-40)*l,22+r*a*4*l*(1-l)]),o)).join(""),[["Cold day, light load",qs],["Hot, still day, heavy load",Ms],["Minimum height",jo]],"An overhead line sags lower on a hot, still day with a heavy load, closer to its minimum height."]}},Bb={flat:!0,frame:()=>({at:{x:0},half:{x:1}}),paint:()=>!1,key(n){return n!=="Escape"?!1:(Zt(),!0)},tick(){let n=Math.min(760,innerWidth)-48;return n!==el&&(el=n,N0()),!1},leave(){K("panel").replaceChildren(),document.body.classList.remove("whole")}};zb="The ideas behind the network: what voltage and current are, why cables get hot, and what happens in a fault. Simplified; the charts are illustrative.",Vb="Written from public information from the network operators, the Energy Networks Association and the Electricity Safety, Quality and Continuity Regulations (ESQCR). Figures and charts are illustrative and vary with the network; they aren't design values."});function O0(){dn(Gb),document.title="Network Anatomy: the UK electricity network, taken apart",K("wait").hidden=!0,Bn||=new si(zf),_t.scene.add(Bn.root),_t.showFloor(!0),Ss=Ys=Ct.matches?Bn.n-1:0,jh=1.2,Bf=0,Bn.setPeel(Ss),Zb(),Yi(-128,17),Yn(18,1.12),Tn(),K("panel").scrollTop=0,tl=!0,K("panel").onscroll=F0,F0()}function F0(){let n=K("panel"),e=n.scrollTop,t=n.clientHeight;K("app").classList.toggle("clear",e<24);let i=e<t*.85;i!==tl&&(tl=i,K("gl").style.visibility=i?"":"hidden",ot())}function Yb(n){let e=n.Ids.reduce((i,s)=>i|te.entry[s].Voltage,0),t=qb[n.Name]||n.Ids[0];return S("article.kind",{},S("a.face",{href:nn(t),tabindex:-1,"aria-hidden":"true"},Sr(t)),S("div.kindhead",{},S("h3",{},n.Name),S("small",{},$b.filter(([i])=>e&i).map(i=>i[1]).join(" \xB7 "))),S("ul",{},n.Ids.map(i=>S("li",{},S("a",{href:nn(i)},Un(i))))))}function Zb(){let n=Hb.all().slice(0,6),e=Fs.get("NetworkAnatomy.Learning").split(",").filter(Boolean).length;lt(K("panel"),S("div.home",{},S("section.hero",{},S("div.herotext",{},S("h1",{},"The electricity network, taken apart"),S("p",{},`Look inside ${te.order.length} pieces of UK distribution equipment in 3D, from the substation to the consumer unit. Strip a cable layer by layer, open up a transformer and see what every part does.`),S("div.row",{},S("a.btn.main.big",{href:"#/library"},"Explore the equipment"),S("a.btn.big",{href:"#/tour/0"},"Follow the supply journey"))),S("a.herocap",{href:nn(zf)},S("span",{},"On show: Waveform 300 mm\xB2 main"),Fe("shut"))),S("div.below",{},n.length>0&&S("section",{},S("h2",{},"Pick up where you left off"),S("div.backrow",{},n.map(t=>S("a",{href:nn(t)},Sr(t),S("span",{},Un(t),S("small",{},Xi(t).Name)))))),S("section",{},S("h2",{},"Guides and labs"),S("div.guides",{},Xb.map(([t,i,s,r])=>S("a.guidecard"+(t==="tour"?".journey":""),{href:"#/"+t},r(),S("div",{},S("h3",{},i),S("p",{},s),t==="learn"&&e>0&&S("p.got",{},`${e} of ${te.lessons.length} lessons finished`)))))),S("section",{},S("h2",{},"All equipment"),S("p.sub",{},"In network order, from the primary substation down to the home."),S("div.kinds",{},te.groups.map(Yb))),S("footer.homefoot",{},S("div.brand",{},oh(),S("span",{},"Network Anatomy")),S("p",{},"Application created by James Procter \xA9 2026. For education only; not affiliated with any manufacturer or DNO."),S("div.row",{},S("button.link",{onclick:Ld},"About this app"),!wn&&S("button.link",{onclick:uh},"Keyboard shortcuts"))))))}var zf,Hb,Bn,Ss,Ys,jh,Bf,tl,U0,Gb,Sr,Wb,Xb,$b,qb,k0=Nt(()=>{vn();yn();Do();gs();ni();Gs();Co();zf="waveform-300-3c",Hb=Io("NetworkAnatomy.Recent"),Ss=0,Ys=0,jh=0,Bf=0,tl=!0,U0=Te();Gb={slow:1.6,modal:()=>K("dialog").open,key(n){return n==="/"?(Ro(),!0):!1},leave(){Bn?.root.removeFromParent(),K("panel").onscroll=null,K("panel").replaceChildren(),K("app").classList.remove("clear")},frame(){let n=(Bn.n-1)*Bn.step+.1;return{at:new N(n/2,0,0),half:new N(n/2,Bn.R,Bn.R)}},insets(){let n=G.w,e=G.h;return Te()&&n<e*1.1?{left:18,right:14,top:84,foot:e*(n<700?.52:.56)}:{left:n*.46,right:n*.03,top:e*.2,foot:e*.3}},tick(n){if(U0!==Te()&&(U0=Te(),lh("home")),!tl||Ct.matches||K("dialog").open)return!1;if(Bf+=n,G.yaw=-128+Math.sin(Bf*.22)*9,Ss!==Ys)Ss=qn(Ss,Ys,n*(Ys<Ss?1.9:.85)),Bn.setPeel(Ss);else if((jh-=n)<=0){let e=Bn.n-1;Ys>=e?(Ys=0,jh=1.6):(Ys++,jh=Ys===e?5:1)}return!0},over(){if(!tl)return;let[,n,e]=ri(On.yaw,On.pitch),t=n.clone().multiplyScalar(.8).addScaledVector(e,-.6),i=Ss<.3?0:Math.min(Bn.n,Math.floor(Ss+.3)+1),s=[];for(let l=0;l<i;l++){let c=Bn.onSurface(l,t),h=c&&kt(c);h&&at.inside(h)&&s.push([l,h])}let r=Te(),a=r?26:32,o=-1e9;for(let[l,c]of s.filter(([h])=>!r||h===0||h===i-1).sort((h,d)=>d[1].x-h[1].x)){o=Math.max(c.y-(r?42:76),o+a);let h=Bn.spec.Layers[l].Name.replace(/ \(.*\)/,""),d=Zi(h)+18;at.line(c,{x:c.x,y:o+22}),at.dot(c),at.tag("h"+l,Math.max(6,c.x-d+8),o,"label",h)}}},Sr=(n,e=480,t=320)=>S("img",{src:`img/${n}.webp`,alt:"",loading:"lazy",decoding:"async",width:e,height:t}),Wb=()=>S("div.wave",{html:`<svg viewBox="0 0 360 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M0 100H360" stroke="#ffffff1c"/>${["#c77838","#e6e8ea","#8c949e"].map((n,e)=>`<path fill="none" stroke="${n}" stroke-width="3" d="M${Array.from({length:91},(t,i)=>`${i*4} ${(100-62*Math.sin(i*4/360*Math.PI*3-e*Math.PI*2/3)).toFixed(1)}`).join("L")}"/>`).join("")}</svg>`}),Xb=[["tour","The supply journey","Follow the current from a 400,000 V pylon to the sockets in a house, one stop at a time.",()=>Sr("tour",1120,688)],["earthing","Earthing lab","TN-C-S, TN-S and TT. See where the current goes in normal use, and in a fault.",()=>Sr("earthing",720,450)],["faults","Fault lab","What damage looks like close up, what causes it and what to do.",()=>Sr("faults",720,450)],["compare","Compare cables","Strip two or three cables side by side, to the same scale.",()=>Sr("compare",720,450)],["learn","Learning","Short lessons on the models themselves, at three levels.",()=>Sr("learn",720,450)],["electricity","How electricity works","Voltage, three phases, heat and fault level, in plain words and charts.",Wb]],$b=[[4,"33 kV"],[2,"11 kV"],[1,"LV"]],qb={"LV mains cables":zf,"LV mains under the street":"linkbox","11 kV overhead lines":"pole-hv"}});var Jb={};var B0=Nt(()=>{$i();n0();o0();v0();Df();I0();D0();k0();Zs("home",O0);Zs("compare",Kg);Zs("tour",r0);Zs("earthing",_0);Zs("faults",M0);Zs("learn",A0);Zs("electricity",L0)});function wi(n){location.hash===n?Vf():location.hash=n}function Vf(){let[n,e]=location.hash.replace(/^#\/?/,"").split("?"),[t,...i]=n.split("/").map(decodeURIComponent),s=new URLSearchParams(e||"");if(K("dialog").open&&K("dialog").close(),!z0)for(let a of["head","left","right","foot","panel"])document.body.dataset.mode!==(Qh[t]?t:te.entry[t]||t==="library"?"inspect":"home")&&K(a).replaceChildren();document.body.classList.remove("nolist","noinfo","whole","table"),z0=!1;let r=Qh[t]?t:te.entry[t]||t==="library"?"inspect":"home";if((nl==="home"||nl==="inspect")&&r!==nl&&(H0=nl==="home"?"#/":"#/"+V0()),nl=r,lh(r),r==="inspect")return Ng(te.entry[t]?t:V0(),+s.get("step")||0);K("wait").hidden=!0,K("tip").hidden=!0,document.body.dataset.mode=r,Qh[r](i,s)}var Qh,z0,H0,nl,Ci,V0,Zt,Zs,$i=Nt(()=>{yn();ni();Gs();Co();Qh={},z0=!0,H0="#/",nl="";Ci=n=>history.replaceState(null,"",n),V0=()=>Lg()||"waveform-300-3c",Zt=()=>wi(H0);Zs=(n,e)=>{Qh[n]=e};(async()=>{try{await Qm()}catch{K("wait").textContent="The library could not be loaded. Check the connection and reload the page.";return}await Promise.resolve().then(()=>(B0(),Jb)),addEventListener("hashchange",Vf),Vf(),document.body.classList.add("ready")})()});$i();export{wi as go,Zt as leave,Ci as note,Zs as room};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
