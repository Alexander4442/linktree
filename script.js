document.getElementById("nome").innerText = CONFIG.nome;
document.getElementById("fotoPerfil").src = CONFIG.fotoPerfil;
document.getElementById("descricao").innerText = CONFIG.descricao;


const btnWhats = document.getElementById("btnWhatsapp");
btnWhats.href = `https://wa.me/${CONFIG.whatsapp}`;

const botoesDiv = document.getElementById("botoes");

botoesDiv.innerHTML += `
  <a class="botao" href="https://wa.me/${CONFIG.whatsapp}" target="_blank">
    WhatsApp
  </a>
`;

botoesDiv.innerHTML += `
  <a class="botao" href="${CONFIG.instagram}" target="_blank">
    Instagram
  </a>
`;

CONFIG.linksPersonalizados.forEach(link => {
    botoesDiv.innerHTML += `
    <a class="botao" href="${link.url}" target="_blank">
      ${link.nome}
    </a>
  `;
});

const galeria = document.getElementById("galeria");
CONFIG.imagensGaleria.forEach(img => {
    const image = document.createElement("img");
    image.src = img;

    image.onclick = () => {
        document.getElementById("modal").style.display = "flex";
        document.getElementById("imagemModal").src = img;
    };

    galeria.appendChild(image);
});

document.getElementById("fechar").onclick = () => {
    document.getElementById("modal").style.display = "none";
};