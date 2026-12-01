# 

**Equipe:** Gustavo Raldi

**ODS:** 11. Tornar as cidades e os assentamentos humanos inclusivos, seguros, resilientes e sustentáveis

**Meta relacionada:** 11.2 Até 2030, proporcionar o acesso a sistemas de transporte seguros, acessíveis, sustentáveis e a preço acessível para todos, melhorando a segurança rodoviária por meio da expansão dos transportes públicos, com especial atenção para as necessidades das pessoas em situação de vulnerabilidade, mulheres, crianças, pessoas com deficiência e idosos

**Área de estudo e período:** Município de Curitiba (domicílios, pontos de ônibus e áreas de ponderação), dados de 2022 e 2026

**Mapa 1:** [Acesso a pontos de ônibus](https://labgeolivreufpr.github.io/sig_sdgs_2026/nome-da-pasta/ods11-transporte-publico/acesso-pontos)

**Mapa 2:** [Oferta e demanda de ônibus](https://labgeolivreufpr.github.io/sig_sdgs_2026/nome-da-pasta/ods11-transporte-publico/oferta-demanda)

**Mapa 3:** [Frequência de ônibus e renda](https://labgeolivreufpr.github.io/sig_sdgs_2026/nome-da-pasta/ods11-transporte-publico/frequencia-renda)

## Pergunta e ligação com o ODS

As análises espaciais tiveram como objetivo espacializar o acesso ao transporte público, seus problemas de oferta e relações com a vulnerabilidade da população. Para atingir a meta 11.2, é necessário identificar para onde é necessário expandir o sistema. Cada um dos mapas explora essa problemática de uma perspectiva diferente.

## Dados

| Camada ou tabela | Fonte ou link | Data de extração | Uso na análise |
| --- | --- | --- | --- |
| Malha viária | [OpenStreetMap](https://www.openstreetmap.org) | novembro de 2026 | Base de cálculo de rotas entre domicílios e pontos de ônibus |
| Linhas, horários e pontos de ônibus | [URBS](https://dadosabertos.c3sl.ufpr.br/curitibaurbs/) | outubro de 2026 | Localização de pontos de parada e informações de linhas de ônibus |
| Endereços de domicílios | [IBGE](https://www.ibge.gov.br/estatisticas/sociais/populacao/22827-censo-demografico-2022.html?edicao=40121) | agosto de 2022 | Localização de domicílios para estimativas de distância e alocação |
| Renda e deslocamentos para trabalho | [IBGE](https://www.ibge.gov.br/estatisticas/sociais/populacao/22827-censo-demografico-2022.html?edicao=47840) | agosto de 2022 | Dados em área de ponderação para estimativa de renda e quantidade de usuários |

## Métodos e resultados

### Análise 1 · Acesso a pontos de ônibus

- **Método e parâmetros:** Conversão da tabela de pontos para dado geoespacial, filtro de linhas de ônibus comuns, conversão da tabela de endereços para dado geoespacial, filtro de domicílios particulares, cálculo de distância em rede entre pontos e domicílios, seleção de domicílios com distâncias maiores que 300 e 500, densidade de kernel com raio 400 m, composição de cores. *Os produtos de uma análise foram reutilizados nas demais.
- **Resultado e leitura do mapa:** O mapa de calor representa a densidade de domicílios em que há uma distância elevada até um ponto de ônibus, em amarelo aqueles entre 300 e 500 m, em vermelho aqueles com mais 500 m. Uma densidade maior de domicílios pode ser interpretada como a falta de pontos de parada no entorno daquele local.

### Análise 2 · Oferta e demanda de ônibus

- **Método e parâmetros:** Cálculo de intervalo médio de horários em cada linha, união da tabela de intervalos aos pontos de parada, buffer de 30 m para agrupar pontos próximos e agrupamento manual de terminais, união espacial para cálcular o intervalo mínimo entre as linhas que passam pelo ponto, polo de inacessibilidade para transformar o buffer em ponto, download de malha viária, tratamento de interseções, cálculo de alocação de rede para cada ponto, sobreposição de pontos de BRT e terminais a partir de uma área de serviço de 500 m e união espacial, cálculo de proporção de usuários na área de ponderação (tabela de deslocamentos para trabalho) e união com domicílios, união espacial entre domicílios e a alocação de ponto mais próxima, soma dos domicílios em cada ponto, produção da simbologia bivariada a partir de intervalos de 15 minutos e distribuição Jenks dos domicílios.
- **Resultado e leitura do mapa:** Cada círculo é um ponto de parada, a cor representa o intervalo médio mínimo que os ônibus passam, o tamanho representa a estimativa de domicílios atendidos diretamente. Quanto maior e mais avermelhado o ponto, mais sobrecarregado (a demanda é maior que a oferta).

### Análise 3 · Frequência de ônibus e renda

- **Método e parâmetros:** Cálculo da frequência média de ônibus por minuto em cada linha, união espacial de pontos com a área de ponderação, agrupamento de pontos por linha e área, soma da frequência de todas as linhas que passam pela área, cálculo de ônibus por dia, normalização utilizado a quantidade de usuários na área (tabela de deslocamentos para trabalho) para chegar à medida de ônibus por dia por usuário, cálculo da renda per capita (tabela de rendimento domiciliar mensar per capita mediano), divisão por salários mínimos, produção de simbologia bivariada a partir de tercis.
- **Resultado e leitura do mapa:** A cor da área de ponderação é um cruzamento da frequência de ônibus e da renda per capita mediana naquela área. Os tons mais escuros representam baixa frequência de ônibus, os tons mais claros representam alta frequência de ônibus. Os tons mais avermelhados representam menor renda, os azuis representam maior renda. As áreas em vermelho escuro podem ser interpretadas como as que demandam maior atenção, por concentrar população vulnerável e poucos ônibus em circulação.

## Limitações

Todas as análises são estimativas com base no nível de detalhe dos dados (agregação, médias, acurácia, cobertura) e em pressupostos de comportamento uniforme (rotas, escolha de ponto de parada, uso do transporte público, distribuição da frota). Também houve arbitrariedades na escolha de alguns  parâmetros de processamento e representação dos dados. Os mapas devem ser interpretados de forma relativa, como comparação para identificar locais de atenção dentro da rede de transporte intramunicipal de Curitiba. Não foram abordados os tempos de viagem no transporte público.

## Produtos e créditos

Mapas interativos: [1](https://labgeolivreufpr.github.io/sig_sdgs_2026/nome-da-pasta/ods11-transporte-publico/acesso-pontos), [2](https://labgeolivreufpr.github.io/sig_sdgs_2026/nome-da-pasta/ods11-transporte-publico/oferta-demanda), [3](https://labgeolivreufpr.github.io/sig_sdgs_2026/nome-da-pasta/ods11-transporte-publico/frequencia-renda)

Mapas em A4: [1](https://github.com/LabgeolivreUFPR/sig_sdgs_2026/blob/main/ods11-transporte-publico/A4-acesso-pontos.pdf), [2](https://github.com/LabgeolivreUFPR/sig_sdgs_2026/blob/main/ods11-transporte-publico/A4-oferta-demanda.pdf), [3](https://github.com/LabgeolivreUFPR/sig_sdgs_2026/blob/main/ods11-transporte-publico/A4-frequencia-renda.pdf)

Mapas produzidos no [QGIS 3](https://qgis.org/)

e exportados pelo plugin [Map to HTML](https://plugins.qgis.org/plugins/facility_app_generator/)

Dados tabulares editados no [LibreOffice Calc](https://www.libreoffice.org/)

[Contribuidores do OpenStreetMap. 2026.](https://www.openstreetmap.org)

[IBGE. Censo Demográfico 2022: Cadastro Nacional de Endereços para Fins Estatísticos. Rio de Janeiro: IBGE, 2024.](https://www.ibge.gov.br/estatisticas/sociais/populacao/22827-censo-demografico-2022.html?edicao=40121)

[IBGE. Censo Demográfico 2022: Resultados Gerais da Amostra por áreas de ponderação. Rio de Janeiro: IBGE, 2026.](https://www.ibge.gov.br/estatisticas/sociais/populacao/22827-censo-demografico-2022.html?edicao=47840)

[URBS. Dados abertos do transporte coletivo de Curitiba. 2026.](https://dadosabertos.c3sl.ufpr.br/curitibaurbs/)
