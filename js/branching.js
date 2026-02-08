
//  Branching         if  /  switch case

// شرط  بيختبره
// نتيجته ممكن تكون true  ,  false



// if (الشرط){
    // الكود اللى هيتنفذ فى حالة تحقق الشرط
// }
// else{
    // الكود اللى هيتنفذ فى حالة عدم تحقق الشرط
// }

// var deg = 50
// if(deg >= 50){
//     alert("Success")
// }
// else{
//     alert("Failed")
// }



// >=90  --> exc  ,  >=80  -> V.g  ,  >=70  -> G  ,  >=50   --> Pass  , <50   --> failed

var deg = -66
if( deg > 100 || deg<0){
    console.log("Invalid Degree")
}
else if( deg>= 90){
    console.log("Excellent")
}
else if( deg>=80 ){
    console.log("Very Good")
}
else if( deg>=70){
    console.log("Good")
}
else if( deg>=50){
    console.log("Pass")
}
else{
    console.log("Failed")
}




var username = 'mai2222'
var mobile = '010000'
var password = '1234'
var gender = 'female'

// (user or mob ) and pass

// if( (username=='ahmed' || mobile=='010000') && password=='1234' ){
//     alert("Welcome")
// }
// else{
//     alert("invalid username or password")
// }


// if(username == 'ahmed' && password=='1234' && gender=='male'){
//     window.location.href = 'about.html'
// }
// else if(username == 'mai' && password=='1234' && gender=='female'){
//     window.location.href = 'index.html'
// }
// else{
//     alert("invalid username or password")
// }


var day = 8
switch (day){
    case 1 :
        console.log("Sat")

    case 2 :
        console.log("Sun")
        break
    case 3 :
        console.log("mon")
        break
    case 4 :
        console.log("tue")
        break
    case 5 :
        console.log("Wed")
        break
    case 6 :
        console.log("thu")
        break
    case 7 :
    case 8 :
        console.log("Fri")
        break
    default :
        console.log("Error")
}