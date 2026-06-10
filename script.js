function verificarNome(){

    const nome = document
        .getElementById("nome")
        .value
        .trim()
        .toLowerCase();

    const mensagem =
        document.getElementById("mensagem");

    // PEGADINHA 1

    if(nome === "paulo"){

        mensagem.innerHTML =
        "🤨 Quem é Paulo?";

    }

    // PEGADINHA 2

    else if(nome === "maria"){

        mensagem.innerHTML =
        "Essa também é gostosa, mas ainda não é ela.";

    }

    // NOMES CORRETOS

    else if(
        nome === "dimitrie" ||
        nome === "vida" ||
        nome === "dimi"
    ){

        window.location.href = "surpresa.html";

    }

    // QUALQUER OUTRO

    else{

        mensagem.innerHTML =
        "Who?";

    }
}