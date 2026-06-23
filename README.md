# catalogo_jogos
Descrição

O Catálogo de Jogos é um aplicativo desenvolvido em React Native com Expo que permite cadastrar, visualizar e remover jogos. O sistema utiliza navegação por abas (BottomTabNavigator) e armazenamento dos dados em estado global.

Funcionalidades
Cadastro de jogos
Listagem de jogos cadastrados
Remoção de jogos
Navegação entre telas utilizando BottomTabNavigator
Como executar o projeto

Clone o repositório:

git clone URL_DO_REPOSITORIO

Entre na pasta do projeto:

cd catalogo_jogos

Instale as dependências:

npm install

Execute o projeto:

npx expo start
Estudo sobre useEffect
O que é o useEffect e qual o seu papel no ciclo de vida de um componente?

O useEffect é um Hook do React utilizado para executar efeitos colaterais em componentes funcionais. Ele é executado após a renderização do componente e pode ser usado para buscar dados, acessar APIs, configurar temporizadores e realizar outras operações que não fazem parte da interface visual.

Como funciona o array de dependências e o que acontece se o deixarmos vazio []?

O array de dependências define quando o useEffect será executado. Quando uma variável é colocada no array, o efeito será executado sempre que essa variável for alterada.

Quando o array é deixado vazio ([]), o useEffect é executado apenas uma vez, logo após a primeira renderização do componente.