import*as readline from 'node:readline/promises';
import {stdin as input, stdout as output} from 'node:process'
const usuarios=[];
let nextid=1;
const rl=readline.createInterface({input,output});
function Usuario(nome,dataNasc,telefone){
    this.id=nextid++;
    this.nome=nome;
    this.dataNasc=dataNasc;
    this.telefone=telefone;
    usuarios.push(this);
}
const qtd_usuarios=()=>usuarios.length;
async function adicionar(){
    console.log("\n");
    try{    
        let nome=await rl.question("Digite o nome:\n");
        let dataNasc=await rl.question("Digite a data de nascimento:\n");
        let telefone=await rl.question("Digite o telefone:\n");
        new Usuario(nome,dataNasc,telefone);
    }catch(erro){
        console.error(erro);
    }
    console.log("\n\n");
}
async function excluir(){
    console.log("\n");
    try{
        const idDito=await rl.question("Digite o ID do usuário");
        const id=Number(idDito);
        const indice=usuarios.findIndex(usuario=>usuario.id===id);
        if(indice!==-1){
            usuarios.splice(indice,1);
            console.log(`Usuário ${id} removido.`);
        }else{
            console.log(`Usuário não encontrado.`);
        }
        listagem();
    }catch(erro){
        console.log(erro);
    }
    console.log("\n\n");
}
function listagem(){
    console.log("\n");
    try{
        let formatacao=usuarios.map(usuario=>`ID: ${usuario.id}, Nome: ${usuario.nome}, Data de nascimento: ${usuario.dataNasc}, Telefone: ${usuario.telefone}`).join("\n");
        console.log(`Quantidade de usuários cadastrados: ${qtd_usuarios()}\n`);
        console.log(formatacao);
    }catch(erro){
        console.log(erro);
    }
    console.log("\n\n");
}
async function menu(){
    let opcao='';
    while(opcao!=='0'){
        console.log("1 - Adicionar usuário\n");
        console.log("2 - Listar usuários\n");
        console.log("3 - Excluir usuário\n");
        console.log("0 - Sair\n");
        opcao=(await rl.question("Escolha uma opção\n")).trim();
        switch(opcao){
            case '1':await adicionar(); break;
            case '2':await listagem(); break;
            case '3':await excluir(); break;
            case '0':console.log("Programa encerrado"); break;
            default:console.log("Opção inválida"); break;
        }
    }
    rl.close();
}
menu();