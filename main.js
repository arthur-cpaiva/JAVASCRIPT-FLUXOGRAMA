let nome

nome=prompt("Escreva o seu nome")

let idade

idade=prompt("Escreva a sua idade")

if (idade>=1 && idade<=120) {

    if (idade<=12) {
        alert(nome + ", você é uma criança")
    } else {
        if (idade<=12 && idade>=18) {
            alert(nome + ", você é um Adolescente" )
        } else {
            if (idade<=18 && idade>=30) {
                alert(nome + ", você é um Jovem")
            } else {
                if (idade<=31 && idade>=65) {
                    alert(nome + ", você é um Adulto")
                } else {
                    alert(nome + ",Você é melhor idade")
                }
            }
        }
    }
    
} else {
    alert("Idade inválida")
}