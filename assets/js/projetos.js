const projetos = [
    { aluno: 'ANA PATRÍCIA ROMÃO BELO', github: 'anapatromao-cmd', publicado: true },
    { aluno: 'ANGELO AUGUSTO NOGUEIRA DA SILVA FILHO', github: 'angeloangelo036', publicado: true },
    { aluno: 'CÁCIO DAVI SIQUEIRA BARROSO', github: 'samuelgsete', publicado: true },
    { aluno: 'EMERSON DAVI LIMA DE MELO', github: 'samuelgsete', publicado: true },
    { aluno: 'GUSTAVO SANTOS DE OLIVEIRA', github: 'gustavosantos377', publicado: true },
    { aluno: 'ISAAC FELIPE DA SILVA FERREIRA', github: 'Isaac20Y', publicado: true }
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

            <a href="https://${projeto.github}.github.io/media-escolar" class="btn btn-primary block" target="_blank">
                Ver página <i data-lucide="square-arrow-out-up-right"></i>
            </a>
        </div>
    `;

    group.appendChild(div);

});