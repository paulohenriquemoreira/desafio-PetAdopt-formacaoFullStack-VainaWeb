// Banco de dados dos pets
let pets = {
    scooby: {
        nome: "Scooby",
        img: "./Assets/scooby.png",
        descricao: "Scooby é um cão leal e protetor. Ama crianças e é muito obediente. Precisa de espaço para correr e brincar. Ideal para famílias ativas."
    },
    pantera: {
        nome: "Pantera",
        img: "./Assets/pantera.png",
        descricao: "Pantera é uma gatinha carinhosa e brincalhona. Ela adora carinho e é muito sociável com outros gatos. Procura uma família que lhe dê muito amor e atenção."
    },
    thor: {
        nome: "Thor",
        img: "./Assets/thor.png",
        descricao: "Thor é um cão cheio de energia e lealdade. Adora brincar e estar perto da família, sempre demonstrando carinho e proteção. Procura um lar onde possa receber amor e ter bastante espaço para gastar sua energia."
    },
    garfield: {
        nome: "Garfield",
        img: "./Assets/garfield.png",
        descricao: "Garfield é um gato independente mas carinhoso. Gosta de explorar e é muito curioso. Ideal para quem quer um companheiro aventureiro."
    }
};

// Seleciona elementos do banner
const fotoGrande = document.getElementById("fotoGrande");
const nomeDoPet = document.getElementById("nomeDoPet");
const descricao = document.getElementById("descricao");

// Seleciona todas as fotos do perfil
const imagensPerfil = document.querySelectorAll(".imgPerfil");

imagensPerfil.forEach(img => {
    img.addEventListener("click", () => {

        // pega o alt da imagem (ex: "Foto do Scooby")
        const altAnimal = img.alt.toLowerCase();

        // extrai o nome do pet a partir do alt
        const chave = altAnimal.includes("scooby") ? "scooby" :
                      altAnimal.includes("pantera") ? "pantera" :
                      altAnimal.includes("thor") ? "thor" :
                      altAnimal.includes("garfield") ? "garfield" : null;

        if (!chave) return;

        const pet = pets[chave];

        // Troca as informações do banner
        fotoGrande.src = pet.img;
        nomeDoPet.textContent = pet.nome;
        descricao.textContent = pet.descricao;
    });
});