let a = Number(window.prompt("ehnii too:"));
let b = Number(window.prompt("hoyrdoh too:"));
let c = Number(window.prompt("guravdah too:"));
let d = Number(window.prompt("dorovdoh too:"));
let z = Number(window.prompt("anhnii too mon uu?"));
let e = 0;

function hamgiinbaga(a, b, c, d) {
    if (a < b && a < c && a < d){
        return a;
    }
    if (b < a && b < c && b < d){
        return b;
    }
    if (c < b && c < a && c < d){
        return c;
    }
    if (d < b && d < c && d < a){
        return d;
    }
}

function niilber() {
    let s = 0;
    for (let i = 0; i <= 10; i++) {
        if (i % 2 === 0) s = s + i;
    }
    return s;
}

function anhniitoo(z,e) {
    for (let n = 2; n <= z; n++) {
        if (z % n === 0) {
        e = e + 1;
        }
    }
    return e;
}

for (let x = 0; x <= 20; x++) {
    if (x % 2 !== 0) console.log(x);
}

console.log("Hamgiin bagani:", hamgiinbaga(a, b, c, d));
console.log("Niilber(1-10 tegsh):", niilber());

if (anhniitoo(z,e) === 1) {
    console.log("Anhnii too mun.");
} else {
    console.log("Anhnii too bish.");
}
