AVALIAÇÃO PRÁTICA 

Data: 07/12/26
Docente: Carlos Roberto da Silva Filho
Curso Técnico em Desenvolvimento de Sistemas
Unidade Curricular: Programação de Aplicativos
Turma: 2C
Estudante: Luiza Luz Baungarten

CAPACIDADES
H4 - Integrar banco de dados por meio da linguagem de programação
H5 - Aplicar métodos e técnicas de programação
H10 - Utilizar padrão de projeto para desenvolvimento de aplicativos
H11 - Utilizar técnicas de integração de aplicações com banco de dados na estruturação do
sistema

CONTEXTUALIZAÇÃO
Uma torrefação e distribuidora de cafés especiais está lançando um aplicativo web de gestão de
estoque para comercializar pacotes de café gourmet (ARABICA, ROBUSTA e BLEND). A empresa
adquire os grãos diretamente de produtores rurais em grandes sacas, realiza a torra e revende os
pacotes para cafeterias e empórios parceiros. Como técnico, você foi designado para especificar e
implementar o primeiro protótipo de um aplicativo web full-stack, utilizando no Backend Node.js com
rotas no padrão REST, empregando o ORM Sequelize com o banco de dados MySQL. No Frontend,
deve-se utilizar HTML5, CSS3 e JavaScript puro com consumo das rotas via Fetch API.
DESAFIO
Desenvolva um aplicativo web full stack contendo as operações CRUD, elaborando o diagrama de
classe, sendo que a 1ª versão deve conter 2 entidades: cliente e cafe, sendo:
● Para Cliente os campos são: nome, email, cpf e telefone.
● Para Cafe os campos são: tipo (ARABICA, ROBUSTA e BLEND), peso (g), quantidade e preco.
● Os dados com o prefixo “cod” representam as chaves primárias e “id” as chaves estrangeiras.
1. Requisitos de Backend e Banco de Dados
● Implementar o CRUD completo (cadastrar, listar, consultar, atualizar e apagar) para a
entidade Cliente, já para a entidade Cafe , apenas a funcionalidade cadastrar.
● As operações de consultar, atualizar e apagar os dados devem ser realizadas pela chave
primária registrada no banco de dados, sendo o banco de dados chamado de “db_crud”.
● Todos os testes das rotas do Backend devem ser feitos pelo arquivo teste.http utilizando a
extensão REST Client.
2. Requisitos de Frontend e Estilização
● Identidade Visual: O formulário e telas devem possuir cor de fundo azul-escuro RGB(25, 130,
210), com formulário centralizado na tela.
● Tipografia: A fonte deve ser “Tahoma”, com cor da letra branca para todo o aplicativo.
● Os textos devem ter tamanho 20% acima do tamanho padrão web e os títulos 40% acima.
● Os campos de entrada devem ter cor de fundo preta e letra branca.
● O aplicativo deve ter sistema de navegação sempre acessível no topo da tela
● As operações CRUD devem ser disparadas pelo clique do mouse.
Os dados para os Testes de Interface (Cliente e Cafe) são:
● codCliente, nome, email, cpf e telefone
● (1, Ana, ana@gmail.com, 123.456.789-12, 48-98877-6655),
● (2, Bruno, bruno@gmail.com, 456.123.789-23, 47-95544-3322),
● (3, Diego, diego@gmail.com, 789.456.123-34, 47-94488-7755);
codCafe, tipo, peso, quantidade, preco.

● (1, arabica, 500, 40, 48.90),
● (2, robusta, 1000, 25, 62.50),
● (3, blend, 250, 60, 29.70);
ENTREGA(S)
● A imagem do diagrama de classe deve ser no formato “.png”.
● A pontuação só será validada se a funcionalidade estiver completa e funcionando no
Frontend e Backend.
● Os dados gravados e validados no banco devem ser executados pelo arquivo teste.http
com a extensão "REST Client"
● Todos os arquivos, pastas e códigos devem ser compactados no formato .zip (excluindo a
pasta node_modules).

LISTA DE VERIFICAÇÃO
CRITÉRIOS DE AVALIAÇÃO CAPACIDADE SIM NÃO JUSTIFICATIVA
ATIVIDADE 01: Modelagem e Especificação utilizando padrão de projetos
Elaborou diagrama de classe que representa as entidades do
aplicativo utilizando padrão de projeto
H10
Implementou modelo físico do banco de dados e inseriu pelo
menos 3 registros conforme padrão de projeto
H10
Criou sistema de navegação funcional conforme as
especificações do aplicativo conforme padrão de projeto
H10
ATIVIDADE 02: Aplicar métodos e técnicas de programação
Aplicou técnicas de programação considerando a especificação
de estilos da interface e usabilidade do aplicativo
H5
Programou a interface gráfica com o front end, buscando os
dados e estruturando no formato de objetos
H5
Programou eventos para captura dos dados e configuração do
protocolo HTTP para troca de dados conforme rotas do projeto
H5
ATIVIDADE 03: Integrar Banco de dados com linguagem de programação
Codificou cadastrar usando framework e padrão REST e
apresentou resposta no front da entidade Cliente
H4
Codificou cadastrar usando framework e padrão REST e
apresentou resposta no front da entidade Cafe
H4
Codificou consultar dados usando framework e padrão REST e
apresentou a resposta no front end da entidade Cliente
H4
ATIVIDADE 04: Utilizar técnicas de integração de aplicações com banco de dados
Codificou apagar dados usando framework e padrão REST e
apresentou resposta no front da entidade Cliente
H11
Codificou atualizar dados usando framework e padrão REST e
apresentou resposta no front da entidade Cliente
H11
Codificou listar dados usando framework e padrão REST e
apresentou a resposta no front end da entidade Cliente
