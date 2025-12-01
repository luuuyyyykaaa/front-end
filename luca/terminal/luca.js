let a = 12;
let b = 21;
let c = 32;
function niilber(a,b,c){
    return a+b+c;
}
function dundaj(a,b,c){
    return (a+b+c)/3;
}
function hamgiinih(a,b,c){
    if(a>b && a>c){
        return a;
    }
    if(b>a && b>c){
        return b;
    }
    if(c>b && a<c){
        return c;
    }
}
console.log("niilber=",niilber(a,b,c))
console.log("dundaj=",dundaj(a,b,c))
console.log("hamgiin ih too ni=",hamgiinih(a,b,c))