/* Restricted teaching interpreter for the repository's C/C++ examples.
 * No eval or execution of native/user-supplied programs. Unsupported constructs fail closed. */
(function(){
const types=new Set(["int","long","short","unsigned","signed","char","bool","double","float","void","Node","size_t","uint32_t","uint64_t"]);
const qualifiers=new Set(["static","const","struct"]);
const bin={"=":1,"+=":1,"-=":1,"*=":1,"/=":1,"%=":1,"?":2,"||":3,"&&":4,"|":5,"^":6,"&":7,"==":8,"!=":8,"<":9,">":9,"<=":9,">=":9,"<<":10,">>":10,"+":11,"-":11,"*":12,"/":12,"%":12};
function lex(code){let out=[];for(const [i,line] of code.split("\n").entries()){if(/^\s*#|^\s*using namespace/.test(line))continue;const rx=/\s+|\/\/.*$|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|[A-Za-z_]\w*|\d+(?:\.\d+)?(?:[eE][+-]?\d+)?[uUlLfF]*|<<=|>>=|\+\+|--|->|::|&&|\|\||==|!=|<=|>=|\+=|-=|\*=|\/=|%=|<<|>>|[{}()[\];,.?:~!+\-*\/%&|^=<>]/g;let m,end=0;while((m=rx.exec(line))){if(m.index!==end)throw Error("Ký hiệu chưa hỗ trợ, dòng "+(i+1));end=rx.lastIndex;if(!/^\s|^\/\//.test(m[0]))out.push({v:m[0],line:i+1})}if(end!==line.length)throw Error("Ký hiệu chưa hỗ trợ, dòng "+(i+1))}out.push({v:"<end>",line:code.split("\n").length});return out}
function parse(code){
 let ts=lex(code),i=0,funcs={},globals=[],nodeFields=[];
 const p=(n=0)=>ts[i+n]?.v,take=()=>ts[i++],eat=x=>p()===x?(i++,true):false,need=x=>{if(!eat(x))throw Error("Cần "+x+", gặp "+p()+" ở dòng "+ts[i].line)},typeStart=()=>types.has(p())||qualifiers.has(p());
 function base(){let words=[],st=false;while(types.has(p())||qualifiers.has(p())){let t=take().v;if(t==="static")st=true;else if(t!=="const"&&t!=="struct")words.push(t)}if(!words.length)throw Error("Kiểu dữ liệu chưa hỗ trợ");return {name:words.join(" "),st}}
 function ptr(){let n=0;while(eat("*"))n++;return n}
 function exp(min=1){let t=take(),a;
 if(t.v==="("){if(typeStart()){let b=base(),stars=ptr();need(")");a={k:"cast",type:b.name,stars,x:exp(13),line:t.line}}else{a=exp();need(")")}}
 else if(["!","~","-","+","&","*","++","--"].includes(t.v))a={k:"un",op:t.v,x:exp(13),line:t.line}
 else if(t.v==="sizeof"){if(p()==="("&&(types.has(p(1))||qualifiers.has(p(1)))){take();let b=base();ptr();need(")");a={k:"size",type:b.name,line:t.line}}else a={k:"size",x:exp(13),line:t.line}}
 else if(t.v==="new"){let b=base();a={k:"new",type:b.name,n:eat("[")?exp():null,line:t.line};if(a.n)need("]")}
 else if(t.v[0]==='"'||t.v[0]==="'"){let raw=t.v.slice(1,-1).replace(/\\(n|r|t|0|\\|'|")/g,(_,x)=>({n:"\n",r:"\r",t:"\t","0":"\0","\\":"\\","'":"'","\"":"\""}[x]));a={k:"lit",v:raw,line:t.line}}
 else if(/^\d/.test(t.v))a={k:"lit",v:Number(t.v.replace(/[uUlLfF]+$/,"")),line:t.line}
 else if(/^[A-Za-z_]\w*$/.test(t.v)){let name=t.v;while(eat("::"))name+="::"+take().v;a={k:"id",name,line:t.line}}
 else throw Error("Biểu thức chưa hỗ trợ: "+t.v+" dòng "+t.line);
 while(true){let op=p();
 if(op==="("){take();let args=[];if(p()!==")"){do{args.push(exp())}while(eat(","))}need(")");a={k:"call",fn:a,args,line:a.line};continue}
 if(op==="["){take();let x=exp();need("]");a={k:"idx",a,x,line:a.line};continue}
 if(op==="->"||op==="."){take();a={k:"field",a,name:take().v,line:a.line};continue}
 if(op==="++"||op==="--"){take();a={k:"post",op,x:a,line:a.line};continue}
 let prec=bin[op];if(!prec||prec<min)break;take();
 if(op==="?"){let y=exp();need(":");let z=exp(prec);a={k:"tern",a,y,z,line:a.line};continue}
 a={k:"bin",op,a,b:exp(prec+(prec===1?0:1)),line:a.line};
 }return a}
 function declAfter(b,stars,name,line,param=false){let len=null,arr=false;if(eat("[")){arr=true;if(p()!=="]")len=exp();need("]")}let init=null;if(eat("=")){if(eat("{")){let list=[];if(p()!=="}")do{list.push(exp())}while(eat(","));need("}");init={k:"init",list}}else init=exp()}return {name,type:b.name,stars,len,arr,st:b.st,init,line}}
 function decl(){let line=ts[i].line,b=base(),items=[];do{let stars=ptr(),name=take().v;items.push(declAfter(b,stars,name,line))}while(eat(","));return {k:"decl",items,line}}
 function stmt(){let line=ts[i].line;if(eat("{")){let body=[];while(p()!=="}"){if(p()==="<end>")throw Error("Thiếu }");body.push(stmt())}need("}");return {k:"block",body,line}}
 if(eat("if")){need("(");let cond=exp();need(")");let yes=stmt(),no=eat("else")?stmt():null;return {k:"if",cond,yes,no,line}}
 if(eat("while")){need("(");let cond=exp();need(")");return {k:"while",cond,body:stmt(),line}}
 if(eat("for")){need("(");let init=p()===";"?null:typeStart()?decl():{k:"expr",x:exp(),line};need(";");let cond=p()===";"?null:exp();need(";");let inc=p()===")"?null:exp();need(")");return {k:"for",init,cond,inc,body:stmt(),line}}
 if(eat("return")){let x=p()===";"?null:exp();need(";");return {k:"return",x,line}}
 if(eat("break")){need(";");return {k:"break",line}}
 if(eat("continue")){need(";");return {k:"continue",line}}
 if(eat("delete")){let arr=eat("[");if(arr)need("]");let x=exp();need(";");return {k:"delete",x,line}}
 if(eat(";"))return {k:"empty",line};if(typeStart()){let d=decl();need(";");return d}
 let x=exp();need(";");return {k:"expr",x,line}}
 while(p()!=="<end>"){if(p()==="typedef"||(p()==="struct"&&p(2)==="{")){eat("typedef");need("struct");need("Node");need("{");while(p()!=="}"){let d=decl();nodeFields.push(...d.items);need(";")}need("}");eat("Node");need(";");continue}
 let line=ts[i].line,b=base(),stars=ptr(),name=take().v;if(eat("(")){let params=[];if(p()==="void"&&p(1)===")")take();else if(p()!==")"){do{let t=base(),st=ptr(),nm=take().v;params.push(declAfter(t,st,nm,line,true))}while(eat(","))}need(")");funcs[name]={name,params,body:stmt(),line,type:b.name,stars};}
 else{let items=[declAfter(b,stars,name,line)];while(eat(","))items.push(declAfter(b,ptr(),take().v,line));need(";");globals.push({k:"decl",items,line})}}
 return {funcs,globals,nodeFields}
}
function build(code,input){
 const program=parse(code.replace(/"%" PRIu32 "\\n"/g,'"%u\\n"')),frames=[],heap=[],calls=[],global=new Map(),tokens=[...input.matchAll(/\S+/g)];let cursor=0,rawPos=0,output="",addr=1000,steps=0,precision=null,streamOK=true;
 const CIN={kind:"cin"},COUT={kind:"cout"},UNDEF=undefined;
 const is=(v,k)=>v&&typeof v==="object"&&v.kind===k;
 const number=v=>{if(typeof v==="string"&&v.length===1)return v.charCodeAt(0);if(typeof v==="boolean")return +v;if(typeof v!=="number"||!Number.isFinite(v))throw Error("Giá trị số chưa hợp lệ");return v};
 const truth=v=>v===CIN?streamOK:v!==undefined&&v!==null&&v!==0&&v!==false&&v!=="\0"&&v!=="";
 const val=v=>{if(v===undefined)return "chưa gán";if(v===null||v===0&&false)return "NULL";if(is(v,"node")||is(v,"ref")||is(v,"array"))return "@"+v.addr+(v.freed?" (đã giải phóng)":"");if(typeof v==="boolean")return v?"true":"false";return String(v)};
 const makeCell=(type,v,stars=0)=>({type,stars,v,addr:addr+=8});
 const array=(len,type,zero=false)=>{if(!Number.isInteger(len)||len<0||len>20000000)throw Error("Kích thước mảng ngoài phạm vi");return {kind:"array",len,type,cells:new Map(),zero,addr:addr+=100}};
 const makeNode=()=>{let o={kind:"node",addr:addr+=100,fields:new Map(),freed:false};for(let f of program.nodeFields)o.fields.set(f.name,makeCell(f.type,undefined,f.stars));heap.push(o);return o};
 const lookup=(name)=>{let c=calls.at(-1);if(c)for(let j=c.scopes.length-1;j>=0;j--)if(c.scopes[j].has(name))return c.scopes[j].get(name);if(global.has(name))return global.get(name);throw Error("Không tìm thấy biến "+name)};
 const current=()=>calls.length?calls.at(-1).scopes.at(-1):global;
 function cellAt(a,i){if(!is(a,"array")||a.freed||!Number.isInteger(i)||i<0||i>=a.len)throw Error("Truy cập mảng không hợp lệ");if(!a.cells.has(i))a.cells.set(i,makeCell(a.type,a.zero?0:undefined));return a.cells.get(i)}
 function ref(x){if(x.k==="id")return lookup(x.name);if(x.k==="idx")return cellAt(ev(x.a),number(ev(x.x)));if(x.k==="field"){let o=ev(x.a);if(!is(o,"node")||o.freed||!o.fields.has(x.name))throw Error("Truy cập Node không hợp lệ");return o.fields.get(x.name)}if(x.k==="un"&&x.op==="*"){let p=ev(x.x);if(!is(p,"ref"))throw Error("Con trỏ không hợp lệ");return p.cell}throw Error("Biểu thức không phải biến")}
 function read(c){if(c.v===undefined)throw Error("Đọc biến chưa khởi tạo");return c.v}
 function assign(c,v){if(is(v,"malloc"))v=c.type==="Node"?makeNode():array(Math.floor(v.bytes/4),c.type);if(c.stars&&v===0)v=null;if(c.type==="char"&&!c.stars&&typeof v==="number")v=String.fromCharCode(v);if(c.type!=="char"&&!c.stars&&typeof v==="string"&&v.length===1)v=v.charCodeAt(0);if(typeof v==="number"&&!Number.isFinite(v))throw Error("Giá trị không hữu hạn");if(c.type==="uint32_t")v=v>>>0;c.v=v;return v}
 function size(x){if(x.type)return x.type==="Node"?16:4;try{if(x.x?.k==="un"&&x.x.op==="*"&&x.x.x.k==="id")return lookup(x.x.x.name).type==="Node"?16:4;let c=ref(x.x);return is(c.v,"array")?c.v.len*4:c.type==="Node"?16:4}catch{return 4}}
 function syncCursor(){while(cursor<tokens.length&&tokens[cursor].index+tokens[cursor][0].length<=rawPos)cursor++}
 function readToken(){let m=/\S+/.exec(input.slice(rawPos));if(!m){streamOK=false;return null}rawPos+=m.index+m[0].length;syncCursor();return m[0]}
 function writeString(a,s){if(!is(a,"array"))throw Error("Cần mảng ký tự");if(s.length>=a.len)throw Error("Chuỗi quá dài");for(let i=0;i<s.length;i++)assign(cellAt(a,i),s[i]);assign(cellAt(a,s.length),"\0")}
 function inputCell(c,fmt){let t=readToken();if(t===null)return false;let v=(fmt==="c"||c.type==="char")?t[0]:Number(t);if(typeof v==="number"&&(!Number.isFinite(v)||Math.abs(v)>Number.MAX_SAFE_INTEGER))throw Error("Số ngoài phạm vi mô phỏng chính xác");assign(c,v);return true}
 function display(v){if(typeof v==="boolean")return v?"1":"0";if(typeof v==="number"&&precision!==null)return v.toFixed(precision);return v===null?"0":String(v)}
 function eq(a,b){if(a===0&&b===null||a===null&&b===0)return true;if(is(a,"ref")&&is(b,"ref"))return a.cell===b.cell;if(typeof a==="string"&&a.length===1&&typeof b==="number")return a.charCodeAt(0)===b;if(typeof b==="string"&&b.length===1&&typeof a==="number")return b.charCodeAt(0)===a;return a===b}
 function operation(op,a,b){if(op==="==")return eq(a,b);if(op==="!=")return !eq(a,b);if(op==="&&")return truth(a)&&truth(b);if(op==="||")return truth(a)||truth(b);a=number(a);b=number(b);switch(op){case "+":return a+b;case "-":return a-b;case "*":return a*b;case "/":if(!b)throw Error("Chia cho 0");return Number.isInteger(a)&&Number.isInteger(b)?Math.trunc(a/b):a/b;case "%":return a%b;case "<":return a<b;case ">":return a>b;case "<=":return a<=b;case ">=":return a>=b;case "<<":return a*2**b;case ">>":return Math.floor(a/2**b);case "|":return (a|b)>>>0;case "&":return a&b;case "^":return a^b;default:throw Error("Toán tử "+op)}}
 function floating(x){if(!x)return false;if(x.k==="id"||x.k==="field"||x.k==="idx"){try{return /double|float/.test(ref(x).type)}catch{return false}}if(x.k==="call")return /double|float/.test(program.funcs[x.fn.name]?.type||"");if(x.k==="cast")return /double|float/.test(x.type);if(x.k==="bin")return floating(x.a)||floating(x.b);if(x.k==="tern")return floating(x.y)||floating(x.z);return false}
 function ev(x){if(!x)return undefined;switch(x.k){
 case "lit":return x.v;
 case "id":if(x.name==="NULL"||x.name==="nullptr")return null;if(x.name==="EOF")return -1;if(x.name==="true")return true;if(x.name==="false")return false;if(x.name==="cin")return CIN;if(x.name==="cout")return COUT;if(x.name==="fixed")return {kind:"fixed"};return read(lookup(x.name));
 case "idx":case "field":return read(ref(x));
 case "cast":{let v=ev(x.x);if(x.stars)return v;if(x.type==="char")return typeof v==="string"?v:String.fromCharCode(v);if(x.type.includes("char"))return number(v)&255;return v}
 case "size":return size(x);
 case "new":return x.n?array(number(ev(x.n)),x.type):makeNode();
 case "tern":return truth(ev(x.a))?ev(x.y):ev(x.z);
 case "post":{let c=ref(x.x),v=read(c);assign(c,number(v)+(x.op==="++"?1:-1));return v}
 case "un":{if(x.op==="&"){let c=ref(x.x);return {kind:"ref",cell:c,addr:c.addr}}if(x.op==="*")return read(ref(x));if(x.op==="++"||x.op==="--"){let c=ref(x.x);return assign(c,number(read(c))+(x.op==="++"?1:-1))}let v=ev(x.x);return x.op==="!"?!truth(v):x.op==="-"?-number(v):x.op==="~"?~number(v):number(v)}
 case "bin":{let op=x.op;if(["=","+=","-=","*=","/=","%="].includes(op)){let c=ref(x.a),v=ev(x.b);return assign(c,op==="="?v:operation(op[0],read(c),v))}
 let a=ev(x.a);if(op==="&&"&&!truth(a))return false;if(op==="||"&&truth(a))return true;if(op===">>"&&a===CIN){inputCell(ref(x.b));return CIN}
 if(op==="<<"&&a===COUT){let b=ev(x.b);if(is(b,"fixed"))precision=6;else if(is(b,"precision"))precision=b.n;else output+=display(b);return COUT}
 let b=ev(x.b);if(op==="/"&&(floating(x.a)||floating(x.b))){if(!number(b))throw Error("Chia cho 0");return number(a)/number(b)}return operation(op,a,b)}
 case "call":{let name=x.fn.name;if(x.fn.k==="field"&&x.fn.a.name==="cin"&&x.fn.name==="tie")return null;if(name==="ios::sync_with_stdio")return null;if(name==="scanf"){let fmt=ev(x.args[0]),spec=[...fmt.matchAll(/%(?:\d+)?(?:ll|l)?([dfucs])/g)];let cnt=0;for(let j=0;j<spec.length;j++){let p=ev(x.args[j+1]);if(spec[j][1]==="s"&&is(p,"array")){let t=readToken();if(t===null)break;writeString(p,t);cnt++;continue}if(!is(p,"ref"))throw Error("scanf cần địa chỉ biến");if(inputCell(p.cell,spec[j][1]))cnt++;else break}return cnt}
 if(name==="printf"){let fmt=ev(x.args[0]),args=x.args.slice(1).map(ev),j=0;output+=fmt.replace(/%(?:\.(\d+))?(?:ll|l)?([dfucs%])/g,(_,prec,t)=>{if(t==="%")return "%";let v=args[j++];if(t==="f")return number(v).toFixed(Number(prec??6));if(t==="c")return typeof v==="string"?v:String.fromCharCode(v);if(t==="s")return String(v);if(typeof v==="boolean")return String(+v);return String(v)});return 0}
 if(name==="fgets"){let arr=ev(x.args[0]),lim=arr.len;if(rawPos>=input.length)return null;let end=input.indexOf("\n",rawPos);end=end<0?input.length:end+1;end=Math.min(end,rawPos+lim-1);writeString(arr,input.slice(rawPos,end));rawPos=end;syncCursor();return arr}if(name==="getchar"){if(rawPos>=input.length)return -1;let c=input.charCodeAt(rawPos++);syncCursor();return c}if(name==="puts"){output+=String(ev(x.args[0]))+"\n";return 0}if(name==="malloc")return {kind:"malloc",bytes:number(ev(x.args[0]))};if(name==="free"){let p=ev(x.args[0]);if(p)p.freed=true;return 0}if(name==="exit")throw Error("Chương trình thoát sớm");if(name==="setprecision")return {kind:"precision",n:number(ev(x.args[0]))};
 if(!program.funcs[name])throw Error("Hàm chưa hỗ trợ: "+name);return call(name,x.args.map(ev))}
 default:throw Error("Biểu thức "+x.k)}}
 function snapshot(line,title,msg){if(++steps>4000)throw Error("Ví dụ vượt 4000 bước");let vars={},arrays=[],focus=[],scopes=[global,...(calls.at(-1)?.scopes||[])];for(let scope of scopes)for(let [k,c] of scope){let v=c.v;if(is(v,"array")){let keys=[...v.cells.keys()],max=Math.min(32,Math.max(0,...keys.map(i=>i+1),Math.min(v.len,8)));arrays.push({name:k,values:Array.from({length:max},(_,i)=>v.cells.has(i)?val(v.cells.get(i).v):v.zero?"0":"—"),len:v.len});vars[k]="mảng "+v.len+" ô"+(v.freed?" (đã giải phóng)":"")}else vars[k]=val(v)}
 let nodes=heap.filter(n=>!n.freed).map(n=>({addr:n.addr,fields:Object.fromEntries([...n.fields].map(([k,c])=>[k,val(c.v)]))}));frames.push({line,title,msg,vars,arrays,nodes,output,stack:calls.map(c=>c.name),inputRead:cursor,inputTotal:tokens.length})}
 function runDecl(d){for(let t of d.items){let c=makeCell(t.type,undefined,t.stars);current().set(t.name,c);if(t.arr){let a=array(number(ev(t.len)),t.type,t.st||current()===global||!!t.init);c.v=a;if(t.init?.k==="init")t.init.list.forEach((v,i)=>assign(cellAt(a,i),ev(v)))}else if(t.init)assign(c,ev(t.init));else if(t.st||current()===global)c.v=t.stars?null:0}snapshot(d.line,"Khai báo / khởi tạo","Tạo biến hoặc mảng; biến chưa được gán hiển thị là “chưa gán”.")}
 function scope(fn){let scopes=calls.at(-1).scopes;scopes.push(new Map());try{return fn()}finally{scopes.pop()}}
 const ret=v=>({flow:"return",v});
 function exec(s){if(++steps>4000)throw Error("Ví dụ quá dài");switch(s.k){
 case "block":return scope(()=>{for(let x of s.body){let r=exec(x);if(r)return r}});
 case "decl":runDecl(s);break;
 case "expr":{ev(s.x);snapshot(s.line,"Thực hiện câu lệnh","Xem giá trị biến, bộ nhớ và kết quả sau khi thực hiện.");break}
 case "delete":{let p=ev(s.x);if(p)p.freed=true;snapshot(s.line,"Giải phóng bộ nhớ","Vùng nhớ được giải phóng; biến con trỏ không tự đổi thành NULL.");break}
 case "if":{let ok=truth(ev(s.cond));snapshot(s.line,"Kiểm tra if",ok?"Điều kiện đúng: chạy nhánh if.":"Điều kiện sai: bỏ nhánh if hoặc chuyển sang else.");if(ok)return exec(s.yes);if(s.no)return exec(s.no);break}
 case "while":{while(true){let ok=truth(ev(s.cond));snapshot(s.line,"Kiểm tra while",ok?"Đúng: tiếp tục thân vòng lặp.":"Sai: kết thúc vòng lặp.");if(!ok)break;let r=exec(s.body);if(r?.flow==="return")return r;if(r?.flow==="break")break}break}
 case "for":return scope(()=>{if(s.init){exec(s.init);/* init uses same line */}while(true){let ok=s.cond?truth(ev(s.cond)):true;snapshot(s.line,"Kiểm tra for",ok?"Điều kiện đúng: chạy thân vòng lặp.":"Điều kiện sai: thoát vòng lặp.");if(!ok)break;let r=exec(s.body);if(r?.flow==="return")return r;if(r?.flow==="break")break;if(s.inc){ev(s.inc);snapshot(s.line,"Cập nhật vòng for","Thực hiện biểu thức tăng/giảm biến vòng lặp.")}}});
 case "return":{let v=ev(s.x);snapshot(s.line,"Return","Kết thúc hàm"+(v===undefined?".":", trả về "+val(v)+"."));return ret(v)}
 case "break":snapshot(s.line,"Break","Thoát vòng lặp gần nhất.");return {flow:"break"};
 case "continue":snapshot(s.line,"Continue","Chuyển sang lượt lặp tiếp theo.");return {flow:"continue"};
 case "empty":break;
 default:throw Error("Câu lệnh "+s.k)}}
 function call(name,args){let fn=program.funcs[name];if(calls.length>80)throw Error("Đệ quy quá sâu");let env=new Map();fn.params.forEach((p,i)=>env.set(p.name,makeCell(p.type,args[i],p.stars)));calls.push({name,scopes:[env]});snapshot(fn.line,"Vào hàm "+name,"Khởi tạo tham số của hàm.");try{return exec(fn.body)?.v}finally{calls.pop()}}
 for(let g of program.globals)runDecl(g);call("main",[]);return {frames,output};
}
window.PUOJ_LINE={build};
})();