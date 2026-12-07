const projetos = [
    { aluno: 'ANA PATRÍCIA ROMÃO BELO', url: '#', publicado: !true },
    { aluno: 'ANGELO AUGUSTO NOGUEIRA DA SILVA FILHO', url: '#', publicado: !true },
    { aluno: 'CÁCIO DAVI SIQUEIRA BARROSO', url: '#', publicado: !true },
    { aluno: 'EMERSON DAVI LIMA DE MELO', url: '#', publicado: !true },
    { aluno: 'GUSTAVO SANTOS DE OLIVEIRA', url: '#', publicado: !true },
    { aluno: 'ISAAC FELIPE DA SILVA FERREIRA', url: '#', publicado: !true }
];

const group = document.querySelector('.cards-group');

projetos.forEach(projeto => {

    let div = document.createElement('div');
    div.classList.add('card-project');

    div.innerHTML = `
        <div class="card-img">
            <img src="assets/img/galeria/projeto/foto3.png" alt="Média escolar">
        </div>
        <div class="card-body">
            <span class="badge badge-${ projeto.publicado ? 'warning' : 'danger' }">
                ${ projeto.publicado ? 'Publicado' : 'Pendente' }
            </span>
            <h1>Média Escolar</h1>
            <p>${projeto.aluno}</p>

            <a href="${projeto.url}" class="btn btn-primary block disabled" target="_blank">
                Ver página <i data-lucide="square-arrow-out-up-right"></i>
            </a>
        </div>
    `;

    group.appendChild(div);

});