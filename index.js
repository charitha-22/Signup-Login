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

function login(userName, password){
    let userNames = ['navya', 'john', 'alice'];

    if(userNames.includes(userName) && password === 'Emp@123'){
        console.log('Login Sucessfull...');
    } else if(userNames.includes(userName) && password !== 'Emp@123'){
        console.log('Wrong Password....');
    } else {
        console.log('User Not Found, Please Signup');
    }   
}

console.log(login('navya', 'Emp@123')); // Login Sucessfull...
console.log(login('john', 'wrongPass')); // Wrong Password....
console.log(login('dave', 'Emp@123')); // User Not Found, Please Signup