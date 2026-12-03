# ODS 11 – Mobilidade e áreas verdes em Curitiba

**Equipe:** Ana Clara Terencio Cavanhe Nicola e Gabriel Antony Trevisan.

**ODS:** 11. Tornar as cidades e os assentamentos humanos inclusivos, seguros, resilientes e sustentáveis.

**Metas relacionada:**
* **11.2 – Transporte seguro, acessível e sustentável.**
* **11.7 – Acesso universal a espaços públicos verdes.**
* **11.5 – Redução de perdas e danos por desastres.**

**Área de estudo e período:** Município de Curitiba (PR). Bairros; áreas de influência dos terminais; e bacias hidrográficas. Dados de 2022 e 2026.

**Mapas interativo:**

1. Acesso ao transporte coletivo em Curitiba: [MapaA1](https://labgeolivreufpr.github.io/sig_sdgs_2026/ods11_cidades_e_comunidades_sustentaveis/MapA1/)

2. Infraestrutura ciclovíaria em Curitiba: [MapaA2](https://labgeolivreufpr.github.io/sig_sdgs_2026/ods11_cidades_e_comunidades_sustentaveis/MapA2/)

3. Terminais de ônibus em Curitiba: [MapaA3](https://labgeolivreufpr.github.io/sig_sdgs_2026/ods11_cidades_e_comunidades_sustentaveis/MapA3/)

4. Área verde por habitante em Curitiba: [MapaB1](https://labgeolivreufpr.github.io/sig_sdgs_2026/ods11_cidades_e_comunidades_sustentaveis/MapB1/)

5. Idosos à 400 m de qualquer praça ou parque em Curitiba: [MapaB2](https://labgeolivreufpr.github.io/sig_sdgs_2026/ods11_cidades_e_comunidades_sustentaveis/MapB2/)

6. Ocupações irregulares em faixa de APP: [MapaB3](https://labgeolivreufpr.github.io/sig_sdgs_2026/ods11_cidades_e_comunidades_sustentaveis/MapB3/)

## Dados

* [IBGE – Censo Demográfico 2022, malha de setores censitários com atributos (PR)](https://ftp.ibge.gov.br/Censos/Censo_Demografico_2022/Agregados_por_Setores_Censitarios/malha_com_atributos/) – população por setor.
* [IBGE – Censo Demográfico 2022, agregados por setores: demografia](https://ftp.ibge.gov.br/Censos/Censo_Demografico_2022/Agregados_por_Setores_Censitarios/Agregados_por_Setor_csv/) – população de 60 anos ou mais (mapa B2).
* [IPPUC – Geodownloads](http://ippuc.org.br/geodownloads/geo.htm) – terminais de transporte, ciclovias, parques e praças, hidrografia, bacias hidrográficas e ocupações irregulares. Acesso em [PREENCHER: data].
* [OpenStreetMap](https://www.openstreetmap.org/copyright) – pontos de ônibus, © Colaboradores do OpenStreetMap, licença ODbL. Extração de [PREENCHER: data] por [PREENCHER: BBBike / QuickOSM].
* [Nações Unidas – Agenda 2030 e ODS 11](https://brasil.un.org/pt-br/sdgs/11)

## Métodos e resultados

### A1 – Acesso a pontos de ônibus (meta 11.2)

* **Pergunta:** que percentual da população de cada bairro de Curitiba residia, em 2022, a até 500 m de um ponto de ônibus?
* **Método:** buffer de 500 m em torno dos pontos de ônibus (dissolvido, 16 segmentos) → interseção com os setores censitários → interpolação por área → soma por bairro → percentual da população do bairro.
* **Resultado:** **75,9% da população de Curitiba** (cerca de 1,35 milhão de pessoas, de 1.773.718) residia a até 500 m de um ponto de ônibus. Cerca de 427 mil pessoas estavam fora desse raio. 17 bairros, quase todos centrais (como Centro, Batel e Água Verde), têm 100% da população coberta, e 37 dos 75 bairros passam de 90%. Os menores valores estão no extremo sul (Campo de Santana, Caximba e Tatuquara) e no oeste (Santa Felicidade e São Braz). No extremo sul, o resultado está subestimado por falta de pontos mapeados no OpenStreetMap: o Tatuquara aparece com 6% de cobertura, embora tenha um terminal de ônibus.
* **O que observar no mapa:** os bairros em tons mais claros têm a menor parcela da população perto de um ponto de ônibus.

### A2 – Ciclovias por habitante (meta 11.2)

* **Pergunta:** quantos metros de ciclovia por mil habitantes cada bairro de Curitiba tinha?
* **Método:** soma dos comprimentos de linha das ciclovias do IPPUC dentro de cada bairro → divisão pela população do bairro × 1.000. Os bairros sem ciclovia foram destacados por uma regra de simbologia.
* **Resultado:** a rede de ciclovias do IPPUC soma cerca de 269 km. 9 bairros não têm nenhuma ciclovia. Os maiores valores se concentram no centro e no eixo norte da cidade, e o sul tem os menores.
* **O que observar no mapa:** os bairros em roxo mais escuro têm mais ciclovia por habitante. Os bairros em cinza não têm ciclovia.

### A3 – Área de influência dos terminais de ônibus (meta 11.2)

* **Pergunta:** quantas pessoas ficam na área de influência de cada terminal de ônibus de Curitiba, considerando o terminal mais próximo em linha reta?
* **Método:** polígonos de Voronoi a partir dos 23 terminais (região de buffer de 100%) → recorte pelo limite municipal → interseção com os setores censitários → interpolação por área → soma por terminal.
* **Resultado:** a soma das 23 áreas é igual à população total de Curitiba (1.773.718), o que confirma que a cidade inteira foi coberta sem dupla contagem. A área do **Terminal Sítio Cercado** concentra cerca de **203 mil pessoas**, seguida do **Guadalupe** (cerca de 116 mil) e do **Tatuquara** (cerca de 116 mil). A menor é a do **Terminal Boa Vista** (cerca de 36 mil): cerca de 5,6 vezes menos gente que a do Sítio Cercado. O sul da cidade tem poucos terminais para muita população.
* **O que observar no mapa:** os polígonos mais escuros são os terminais com mais população na sua área de influência.

### B1 – Área verde por habitante (meta 11.7)

* **Pergunta:** quantos m² de área verde pública por habitante cada bairro de Curitiba tinha em 2022?
* **Método:** parques e praças do IPPUC mesclados e dissolvidos (para não somar duas vezes a mesma área) → interseção com os bairros → soma da área verde por bairro (Estatísticas por categorias) → divisão pela população do bairro.
* **Resultado:** Curitiba tem cerca de 15,9 km² de parques e praças públicos, ou **9,0 m² por habitante**. A distribuição é muito desigual: a mediana dos bairros é de 4,0 m², e **44 dos 75 bairros**, onde vive cerca de 1 milhão de pessoas, têm menos de 5 m² por habitante. Os maiores valores estão em Santo Inácio (102 m²), São João (102 m²), Cascatinha (99 m²) e Alto Boqueirão (91 m²). Lamenha Pequena e Riviera não têm área verde pública, e Caximba, Orleans e Cabral têm menos de 0,5 m². Bairros muito populosos também ficam baixos, como Xaxim (1,4 m²), Pinheirinho (1,5 m²) e Água Verde (1,2 m²).
* **O que observar no mapa:** o valor de cada bairro está escrito sobre ele. Os tons mais escuros de verde mostram mais área verde por habitante.

### B2 – Idosos sem praça ou parque por perto (meta 11.7)

* **Pergunta:** quantos idosos (60 anos ou mais) moravam, em 2022, a mais de 400 m de qualquer praça ou parque em Curitiba?
* **Método:** buffer de 400 m em torno de parques e praças (a distância usada no indicador ODS 11.7.1) → diferença entre os setores censitários e o buffer (áreas fora do alcance) → interpolação por área com a população de 60 anos ou mais (IBGE, Censo 2022) → soma.
* **Resultado:** a área a até 400 m de praças e parques cobre a maior parte de Curitiba. As áreas que ficam de fora estão principalmente no extremo sul e nas bordas oeste da cidade. [PREENCHER: total de idosos fora do raio de 400 m e percentual dos idosos de Curitiba]
* **O que observar no mapa:** à esquerda, em verde, a área a até 400 m de praças e parques. À direita, a densidade de idosos por setor censitário.

### B3 – Ocupações irregulares em faixa de APP (meta 11.5)

* **Pergunta:** quantas ocupações irregulares de Curitiba estão a até 30 m de rios, por bacia hidrográfica?
* **Método:** buffer de 30 m nos rios do IPPUC (a Área de Preservação Permanente de rios com menos de 10 m de largura, pelo Código Florestal, Lei 12.651/2012, art. 4º) → seleção pela localização das ocupações irregulares que tocam essa faixa → contagem por bacia hidrográfica.
* **Resultado:** as ocupações em APP são muito concentradas: a bacia mais crítica, que atravessa o oeste de Curitiba de norte a sul, tem de 100 a 110 ocupações em faixa de APP, enquanto as demais bacias têm de 10 a 60. [PREENCHER: nome da bacia mais crítica e total de ocupações em APP na cidade]
* **O que observar no mapa:** as bacias mais escuras concentram mais ocupações. Em vermelho estão as ocupações irregulares, e em amarelo a faixa de APP de 30 m.


## Limitações

* **Distância em linha reta:** os buffers (A1, B2, B3) e os polígonos de Voronoi (A3) usam distância euclidiana. Eles não consideram a rede de ruas, o tempo de caminhada nem barreiras como rios, rodovias e ferrovias.
* **População uniforme no setor:** a interpolação por área supõe que a população se distribui por igual dentro de cada setor censitário.
* **Dados do OpenStreetMap:** a completude depende do mapeamento colaborativo. No extremo sul (Tatuquara, Campo de Santana e Caximba) faltam pontos de ônibus mapeados, o que subestima a cobertura do mapa A1 nessa região.
* **Efeito de borda:** pontos de ônibus e terminais da Região Metropolitana, logo depois da divisa, não foram considerados, embora também atendam quem mora perto dela.
* **Indicadores de quantidade:** o A1 não considera a frequência das linhas, o A2 não mede conectividade nem qualidade da rede, e o A3 não considera a capacidade de cada terminal nem a escolha real dos usuários.
* **Bairros pouco populosos:** nos índices por habitante (A2, B1), bairros com pouca população e uma ciclovia ou um parque grande ficam com valores muito altos.
* **Área verde (B1):** considera só os parques e praças públicos do IPPUC, não toda a cobertura vegetal da cidade, e mede quantidade, não acesso.
* **Acesso a praças (B2):** uma praça pequena conta igual a um parque grande.
* **Ocupações em APP (B3):** a contagem é por ocupação, não por número de famílias, e a faixa de 30 m é uma regra geral, que fica maior em rios mais largos.
