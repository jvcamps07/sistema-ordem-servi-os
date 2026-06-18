let ordens = JSON.parse(localStorage.getItem("ordens")) || [];

const form = document.getElementById("osForm");
const lista = document.getElementById("listaOS");

function salvar() {
    localStorage.setItem("ordens", JSON.stringify(ordens));
}

function mostrarOrdens() {

    lista.innerHTML = "";

    ordens.forEach((os) => {

        lista.innerHTML += `
            <div class="card">
                <h3>${os.cliente}</h3>
                <p><strong>Equipamento:</strong> ${os.equipamento}</p>
                <p><strong>Defeito:</strong> ${os.defeito}</p>
                <p><strong>Status:</strong> ${os.status}</p>
            </div>
        `;
    });
}

form.addEventListener("submit", (e) => {

    e.preventDefault();

    const novaOS = {
        cliente: document.getElementById("cliente").value,
        equipamento: document.getElementById("equipamento").value,
        defeito: document.getElementById("defeito").value,
        status: document.getElementById("status").value
    };

    ordens.push(novaOS);

    salvar();
    mostrarOrdens();

    form.reset();
});

mostrarOrdens();