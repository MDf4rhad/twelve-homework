let marks = 40;

if(marks >=0 && marks < 33){
    console.log('you failed')
} 
else if(marks >= 33 && marks <=39){
    console.log('You got D grade');
}
else if(marks >= 40 && marks <=49){
    console.log('You got C grade');
}
else if(marks >= 50 && marks <=59){
    console.log('You got B grade');
}
else if(marks >= 60 && marks <=69){
    console.log('You got A- grade');
}
else if(marks >= 70 && marks <=79){
    console.log('You got A grade');
}
else if(marks >= 80 && marks <=100){
    console.log('You got A+ grade');
}
else{
    console.log('Please enter a valid number')
}