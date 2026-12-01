# Estudos exploratórios sobre Taxas de Evasão e Taxas de Abandono escolar na Educação Básica no estado do Paraná e município de Curitiba
**Equipe:** Ana Luísa S de M Momm  
**ODS 4:** Educação de qualidade · **Meta relacionada:** 4.1   
**Área de estudo e período:** municípios do Paraná em 2021 (mapa 1) · bairros e escolas de Curitiba em 2023 (mapas 2 e 3)   
**Mapas interativos:**
1. [Abrir mapa 1 no GitHub Pages](https://labgeolivreufpr.github.io/sig_sdgs_2026/ods4_taxas-evasao-abandono/mapa1/)
2. [Abrir mapa 2 no GitHub Pages](https://labgeolivreufpr.github.io/sig_sdgs_2026/ods4_taxas-evasao-abandono/mapa2/)
3. [Abrir mapa 3 no GitHub Pages](https://labgeolivreufpr.github.io/sig_sdgs_2026/ods4_taxas-evasao-abandono/mapa3/)

## Pergunta e ligação com o ODS

Análise 1 - Quais municípios do Paraná concentram maiores taxas de evasão escolar nos ensinos fundamental e médio?  
Análise 2 - Quais bairros de Curitiba concentram maiores taxas de abandono escolar no ensino médio da rede pública e como essas taxas se relacionam com os índices socioeconômicos dos alunos?  
Análise 3 - Existe relação entre as taxas de abandono escolar no ensino médio da rede pública e o tempo percorrido até os pontos de ônibus do eixo estrutural de Curitiba?

As perguntas buscam explorar como as taxas de evasão e abandono escolar na Educação Básica se distribuem espacialmente no estado do Paraná e no município de Curitiba e se existem relações espaciais com outras variáveis. Essas análises se relacionam com a ODS 4 (educação de qualidade), meta 4.1 - "Até 2030, garantir que todas as meninas e meninos completem o ensino primário e secundário livre, equitativo e de qualidade, que conduza a resultados de aprendizagem relevantes e eficazes", uma vez que taxas de evasão e abandono escolar são desafios a serem superados para atingir parte da meta.

## Dados

| Camada ou tabela | Fonte ou link | Ano ou data de extração | Uso na análise |
| --- | --- | --- | --- |
| Taxas de evasão escolar | [INEP](link) | 2021 | Espacialização das taxas de evasão escolar na educação básica por município do Paraná|
| Taxas de abandono escolar | [INEP](link) | 2023 | Espacialização das taxa de abandono escolar na educação básica por bairro de Curitiba; Representação proporcional do total de alunos que abandonaram a escola na educação básica no ano de referência, por escola |
| Catálogo de escolas | [INEP](link) | Não informado | Localização das escolas com número identificador utilizada para unir atributos e agregar dados aos bairros de Curitiba |
| Quantidade de matrículas | [INEP](link) | 2023 | Cálculo do total de alunos que abandonaram a escola na educação básica no ano de referência para fins de agregação|
| Municípios e mesorregiões do Paraná | [IBGE](link) | 2022 | Representação das áreas e unidades de análide |
| Índices socioeconômicos dos alunos | [INSE](link) | 2023 | Medição de desigualdades socioeconômicas, análise de clusters e sua relação com taxas de abandono escolar |
| Divisa de Bairros | [IPPUC](link) | 2024 | Representação das áreas e unidades de análide |
| Eixos estruturantes | [IPPUC](link) | Não informado | Localização dos pontos de ônibus nos eixos estruturantes; Análise de acesso ao BRT dos eixos estruturantes até as escolas|
| Eixos de rua | [IPPUC](link) | 2025 | Rede de conexão entre pontos de ônibus do eixo estrutural e as escolas |
| Pontos de ônibus | [URBS](link) | 2026 | Localização dos pontos de ônibus nos eixos estruturantes |

## Métodos e resultados

### Análise 1 · Taxas de evasão na educação básica por município do Paraná em 2021

A análise foi realizada utilizando softwares QGIS e GEODA. No QGIS, foi realizado join do arquivo .csv contendo taxas de abandono escolar do ensino básico por município com arquivo shapefile dos dados vetoriais dos municípios do paraná. A chave utilizada para o join foi o código cadastral dos municípios. A representação graduada das taxas de evasão no ensino fundamental foi sobreposta à representação graduada das taxas de evasão no ensino médio no outro com auxílio do Plugin "Bivariate QGIS". Utilizou-se como SRC de Projeto SIRGAS 2000 UTM 22 S.   
Essa camada resultante foi exportada em formato .gpkg para leitura no software GEODA quanto à influência dos vizinhos nas taxas de evasão. Para verificar ocorrência de clusters relacionados às taxas, utilizou-se análise LISA tanto para o ensino fundamental quanto para o ensino médio.  
Dessa forma, foram produzidos o mapa bicloroplético das taxas de evasão e os mapas das análises de clusters. Enquanto o primeiro mapa demostra padrões e desigualdades em relação às taxas por meio de escala de cores, o mapa de clusters permite aferir estatisticamente esses padrões por meio de testes de significância e do índice de Moran.

### Análise 2 · Taxas de abandono e índices socioeconômicos na educação pública do ensino médio agregados por bairro de Curitiba em 2023

No software QGIS foram cruzados dados do catálogo de escolas, taxas de abandono, índices socioeconômicos dos alunos, quantidade de alunos que respondeu a pesquisa do INSE e número de matrículas da rede pública de ensino médio em Curitiba. A partir da camada de pontos vetoriais das escolas foi realizado join com demais camadas .csv pelo código identificador de cada colégio. Assim, foi possível calcular o número de estudantes que abandonaram a escola por unidade educacional e agregar esses dados aos bairros (polígonos vetoriais), a fim de calcular as taxas de abandono por bairro. Já para o agregar os índices socioeconômicos dos estudantes de cada escola aos bairros foi necessário realizar média ponderada, utilizando como peso o número de estudantes que respondeu à pesquisa socioeconômica em 2023. Para realizar ambos spacial join utilizou-se comando SQL pela ferramenta nativa do QGIS "expressão SQL", conforme segue:

```sql
SELECT 
    b.*,
    SUM(e."QTD_ALUNOS_INSE") AS soma_alunos_inse,
    SUM(e."QT_MAT_MED") AS soma_mat_med,
    SUM(e."QT_ABANDONO_MED") AS soma_abandono_med,
    SUM(e."MEDIA_INSE" * e."QTD_ALUNOS_INSE") / 
    NULLIF(
        SUM(CASE WHEN e."MEDIA_INSE" IS NOT NULL THEN e."QTD_ALUNOS_INSE" ELSE 0 END), 
        0
    ) AS media_pond_inse
FROM 
    "DIVISA_DE_BAIRROS" AS b
LEFT JOIN 
    "Escolas_cwb_med_publica" AS e
ON 
    ST_Intersects(b.geometry, e.geometry)
GROUP BY 
    b.rowid
```

Foi realizado mapa de clusters dos índices socioeconomicos dos alunos agregados por bairro utilizando análise LISA no software GEODA, para verificar se há formação de padrões de desigualdades sociais espacializadas. Seguem resultados na tabela abaixo:

| Variável analisada | Moran's I | pseudo-p-value |Resultado|
| --- | --- | --- | --- |
| Índice socioeconomico | 0.122 | 0.056 | Correlação positiva fraca, sem evidência forte de autocorrelação espacial global|

Por fim, foi verificado também no software GEODA se há relação entre a variação dos índices socioeconômicos nas escolas e a variação da taxa de abandono escolar. Seguem resultados:

| Variável independente | Variável dependente | R² | slope b | p-value-b |Resultado|
| --- | --- | --- | --- | --- | --- |
| Índice socioeconomico | Taxa de abandono | 0.167 | -1.438 | 0.003 | O índice socioeconomico sozinho explica apenas 16,7% da variação da taxa de abandono. As variáveis possuem relação inversa conforme esperado (maior índice socioeconomico, menor taxa de abandono). Os resultados são estatisticamente significativos. |

### Análise 3 · Estudo exploratório da relação entre taxas de abandono da rede pública do ensino médio e tempo de deslocamento até pontos de ônibus do eixo estrutural de Curitiba em 2023
A última análise buscou explorar se haveria relação entre o tempo de deslocamento dos pontos de ônibus dos eixos estuturantes e as taxas de abandono no ensino médio. As isócrinas de 600 em 600 segundos (10 em 10 minutos) foram feitas com auxílio do plugin QNEAT. Foi considerada uma velocidade de 5km/h para simular a velocidade do pedestre. Por meio de spacial join coletou-se os tempos das isócrinas para a camada de pontos vetoriais que representam as escolas, extraindo os valores do geocampo para o geo-objeto. Novamente foi feita análise com auxílio do software GEODA para verificar possível relação entre as variáveis. No entando, os resultados mostraram que não há relação linear entre as variáveis, uma vez que os valores de Coeficiente de Determinação (R²) e slope-b apareceram zerados. 


## Limitações

As análises pretendiam considerar apenas taxas de evasão. Porém, os dados de evasão mais atualizados datam de 2021, ano pandêmico e atípico que podem ter alterado as taxas em relação a outros anos. Além disso, os dados de evasão só foram disponibilizados de maneira agregada por município ou estado, ou seja, não foram disponibilizados dados de evasão por escola. Assim, foram utilizados dados de abandono nas análises das escolas como indicativo de um problema semelhante - alunos que potencialmente podem não ter se graduado no Ensino Básico. As análises se limitam ao ano específico de referência, sem levar em consideração a variação das taxas ao longo do tempo. O tempo de deslocamento considerou apenas a rede BRT dos eixos estruturantes, sem considerar outras redes do transporte público. As taxas coletadas são valores arredondados, que podem distorcem o número absoluto de alunos ao serem convertidas. As escalas do mapa bicloroplético possuem amplitude e valores diferentes quando se compara ensino fundamental com ensino médio, visto que as taxas de evasão no ensino fundamental são menores. 


## Produtos e créditos

[Liste os produtos adicionais previstos no enunciado. Use caminhos relativos para arquivos que estão na própria pasta. Registre as atribuições e licenças das bases redistribuídas, quando aplicável.]