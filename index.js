function signUp(userName){
 let userNames = ['navya', 'john', 'alice'];
    if(userNames.includes(userName)){
        console.log('User Already Regsistered, Please Login');
    } else {
        userNames.push(userName);
        console.log('Signup Sucessfull, Please Login');
    }
}

console.log(signUp('navya')); // User Already Regsistered, Please Login
console.log(signUp('mike'));  // Signup Sucessfull, Please Login