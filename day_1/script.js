function resultChecker(name,marks){
    console.log("Student",name);
    if(marks>=40){
        console.log("Your grade is C ");
        console.log("Your Percentage is " , (marks/100)*100)
    }else if(marks>=65){
        console.log("Congratulations , your grade is B ");
         console.log("Your Percentage is " , (marks/100)*100)
    }else if(marks>=95){
         console.log("Congratulations , your grade is A ");
         console.log("Your Percentage is " , (marks/100)*100);
    }else{
        console.log("Ah! you are fail.");
    }
}
resultChecker("Uzair",50);
resultChecker("Ali",30);