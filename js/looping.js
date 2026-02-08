
// looping      for / while  / do while / foreach      التكرار

//   for( start value   ;   end value ;  step ) {
        // repeated code  
//   }

    //             i=i+1 -  i++  -  i+=1
for( i=1 ; i<=10 ; i+=3 ){
    document.writeln(i + "Ahmed <br>")
}

var sum=0
for(j=1 ; j<=3 ; j++){
    sum = sum + j
}

// alert(sum)


for(x=10 ; x>=5 ; x-=1 ){
    console.log(x)
}

document.writeln("<div style='text-align:center'>")
for ( a=1 ; a<=20 ; a++){
    for(b=1 ; b<=a ; b++ ){
        document.writeln("*")
    }
    document.writeln("<br>")
}

for(q=20 ; q>=1 ; q--){
    for(w=1 ; w<=q ; w++){
        document.writeln("*")
    }
    document.writeln("<br>")
}
for ( u=1 ; u<=7 ; u++){
    for(l=1 ; l<=u ; l++ ){
        document.writeln("*")
    }
    document.writeln("<br>")
}

document.writeln("</div>")

document.writeln("<br><br><br><br><br><br>")


// ------------------------ while ------------------------


let start = 100
while(start<=20){
    console.log(start)
    start+=1
}


let c = 1
let s = 0
while (c<=20){
    s=s+c 
    c++
}
console.log(s)

// ------------------------- do while ------------------

let counter = 100
do{
    console.log(counter)
    counter = counter+1
}
while(counter<=20)

// ----------------------------------------------------------

var data=['ahmed' , 'mohamed' , 'amr' , 'karim' , 'salah' , 'wael' , 'sayed', 'omar' , 'ibrahem' , 'ali' , 'khaled']

// document.writeln("<h1>" + data[0] + "</h1>")
// document.writeln("<h1>" + data[1] + "</h1>")
// document.writeln("<h1>" + data[2] + "</h1>")
// document.writeln("<h1>" + data[3] + "</h1>")
// document.writeln("<h1>" + data[4] + "</h1>")
// document.writeln("<h1>" + data[5] + "</h1>")
// document.writeln("<h1>" + data[6] + "</h1>")
// document.writeln("<h1>" + data[7] + "</h1>")

for(countdata=0 ; countdata<data.length ; countdata++){
    document.writeln("<h1>" + data[countdata] + "</h1>")
}

// ----------------- forEach ---------------------------

data.forEach(function(nn){
    document.writeln("<h1>" + nn + "</h1>")
})