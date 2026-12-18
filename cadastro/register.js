import*as readline from 'node:readline/promises'
import {stdin as input,stdout as output} from 'node:process'
const users=[];
let nextid=1;
const rl=readline.createInterface({input,output});
function User(name,birthDate,phone){
    this.id=nextid++;
    this.name=name;
    this.birthDate=birthDate;
    this.phone=phone;
    users.push(this);
}
const total_users=()=>users.length;
async function addUser(){
    console.log("\n");
    const users_before=users.length;
    try{
        let name;
        let patternName="(?=.{3,50}$)[A-Za-zÀ-ÿ]{3,}(?: [A-Za-zÀ-ÿ]+)*";
        let regexName=new RegExp(`^${patternName}$`);
        let validName;
        do{
            name=(await rl.question(`Write your name:\n`)).trim();
            validName=regexName.test(name);
            if(!validName){
                console.log("Write a valid name. Try again.\n(VALID NAMES: between 3 to 50 characters)\n");
            }
        }while(!validName);
        let birthDate;
        let patterndate="\\d{2}/\\d{2}/\\d{4}";
        let regexDate=new RegExp(`^${patterndate}$`);
        let validDate;
        do {
            birthDate=(await rl.question(`Write your birth date:\n`)).trim();
            validDate=regexDate.test(birthDate);
            if(!validDate){
                console.log("Write a valid date. Try again.\n(VALID DATES: mm/dd/yyyy)\n");
            }
        } while (!validDate);
        let phone;
        let patternphone="\\d{2} \\d{5}-\\d{4}";
        let regexPhone=new RegExp(`^${patternphone}$`);
        let validPhone;
        do {
            phone=(await rl.question(`Write your phone number:\n`)).trim();
            validPhone=regexPhone.test(phone);
            if(!validPhone){
                console.log("Write a valid phone number. Try again.\n(VALID PHONES NUMBER: xx xxxxx-xxxx)\n");
            }
        } while (!validPhone);
        const user=new User(name,birthDate,phone);
        if(users.length>users_before){
            console.log(`User ${name} saved successfully.\n`);
            let formattedUser=`ID: ${user.id}, Name: ${user.name}\nBirth date: ${user.birthDate}\nPhone number: ${user.phone}.`;
            console.log(formattedUser);
        }else{
            console.log("ERROR: user not saved.");
        }
    }catch(error){
        console.log(error);                                 
    }
    console.log("\n\n");
}
async function deleteUser(){
    console.log("\n");
    try{
        const writtenID=(await rl.question(`Write user ID.\n`)).trim();
        const id=Number(writtenID);
        const index=users.findIndex(user=>user.id===id);
        if(index!==-1){
            users.splice(index,1);
            console.log(`ID ${id} user removed.\n`);
        }else{
            console.log(`ID user not found.\n`);
        }
        listUsers();
    }catch(error){
        console.log(error);
    }
    console.log("\n\n");
}
function listUsers(){
    console.log("\n");
    try{
        let formatting=users.map(user=>`ID: ${user.id}, Name: ${user.name}\nBirth date: ${user.birthDate}\nPhone number: ${user.phone}.`).join("\n\n");
        console.log(formatting);
        console.log(`Total users registered: ${total_users()}.\n`);
    }catch(error){
        console.log(error);
    }
    console.log("\n\n");
}
async function menu(){
    let option='';
    while(option!=='0'){
        console.log("1 - Add new user.\n");
        console.log("2 - List all users.\n");
        console.log("3 - Delete user.\n");
        console.log("0 - Exit.\n");
        option=(await rl.question("Choose an option.\n")).trim();
        switch(option){
            case'1':await addUser();break;
            case'2':await listUsers();break;
            case'3':await deleteUser();break;
            case'0':console.log("Exit program.");break;
            default:console.log("Invalid option.\n");break;
        }
    }
    rl.close();
}
menu();