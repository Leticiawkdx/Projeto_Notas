let listaAlunos = [];

function cadastrar() {
    let nome = document.getElementById("nome").value;
    let n1 = parseFloat(document.getElementById("nota1").value);
    let n2 = parseFloat(document.getElementById("nota2").value);

    if (nome === "" || isNaN(n1) || isNaN(n2)) {
        alert("Por favor, preencha todos os campos!");
        return;
    }

    let media = (n1 + n2) / 2;
    let situacao = (media >= 7) ? "Aprovado" : "Reprovado";
    
    let aluno = {
        nome: nome,
        nota1: n1,
        nota2: n2,
        media: media.toFixed(1),
        situacao: situacao
    };

    listaAlunos.push(aluno);

    document.getElementById("nome").value = "";
    document.getElementById("nota1").value = "";
    document.getElementById("nota2").value = "";
   
    atualizarEcra();
}

function atualizarEcra() {
    let tabela = document.getElementById("corpoTabela");
    let listaDez = document.getElementById("listaDez");
    let areaDestaque = document.getElementById("areaDestaque");
    
   
    tabela.innerHTML = "";
    listaDez.innerHTML = "";
   
   
    for (let i = 0; i < listaAlunos.length; i++) {
        let a = listaAlunos[i];
        let classeCor = (a.situacao === "Aprovado") ? "aprovado" : "reprovado";
        
        tabela.innerHTML += "<tr>" +
            "<td>" + a.nome + "</td>" +
            "<td>" + a.nota1 + "</td>" +
            "<td>" + a.nota2 + "</td>" +
            "<td>" + a.media + "</td>" +
            "<td class='" + classeCor + "'>" + a.situacao + "</td>" +
        "</tr>";
    }

  
    let topAlunos = listaAlunos
        .filter(aluno => parseFloat(aluno.media) === 10)
        .slice(0, 5);

   
    if (topAlunos.length > 0) {
        areaDestaque.style.display = "block";
        
      
        for (let j = 0; j < topAlunos.length; j++) {
            listaDez.innerHTML += "<li> 😊🏆❤️ " + topAlunos[j].nome + "</li>";
        }
    } else {
        areaDestaque.style.display = "none";
    }
}