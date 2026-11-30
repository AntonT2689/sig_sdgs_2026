# Densidade e acesso à saúde e ao lazer na mancha urbana de Campo Largo (PR)

**Equipe:** João Victor Rodrigues Bueno (Engenharia Cartográfica e de Agrimensura, UFPR)  
**ODS:** 11 · Cidades e comunidades sustentáveis · **Meta relacionada:** 11.7 (e 11.2 como referência de distância)  
**Área de estudo e período:** mancha urbana contínua da sede de Campo Largo (PR), 155 setores censitários do Censo 2022; equipamentos do OpenStreetMap extraídos em novembro de 2026  
**Mapa interativo:** [Abrir mapa no GitHub Pages](https://labgeolivreufpr.github.io/sig_sdgs_2026/ods11_saude-lazer-campo-largo/) · [Arquivo de entrada](index.html)

## Pergunta e ligação com o ODS

Onde mora a população da sede de Campo Largo e a que distância ela está de uma unidade de saúde e de uma área de lazer?

A meta 11.7 pede acesso para todos a espaços públicos seguros, inclusivos e verdes, e a UN-Habitat usa 400 m, ou cerca de 5 minutos a pé, como a distância de acesso a uma praça ou parque no indicador 11.7.1. Para a saúde usei como base as distâncias do indicador 11.2.1, de 500 m e 1 km. Então o trabalho cruza a população de cada setor com a distância até o equipamento mais perto, para ver quantas pessoas estão perto e onde estão as que ficam longe.

## Dados

| Camada ou tabela | Fonte ou link | Ano ou data de extração | Uso na análise |
| --- | --- | --- | --- |
| Setores censitários com atributos | [IBGE, Censo 2022, malha com atributos](https://ftp.ibge.gov.br/Censos/Censo_Demografico_2022/Agregados_por_Setores_Censitarios/malha_com_atributos/) | Censo 2022; download em nov. 2026 | População de cada setor (`v0001`), área e situação urbana |
| Malha municipal do Paraná | [IBGE, malha municipal 2024](https://geoftp.ibge.gov.br/organizacao_do_territorio/malhas_territoriais/malhas_municipais/municipio_2024/UFs/PR/) | 2024 | Limite do município e mapa de localização |
| Vias, unidades de saúde e equipamentos de lazer | [© colaboradores do OpenStreetMap](https://www.openstreetmap.org), licença ODbL | Recorte exportado em nov. 2026 | `amenity=clinic, hospital` (17 unidades) e `leisure=park, playground, pitch, sports_centre, stadium` (32 equipamentos) |

## Métodos e resultados

Tudo foi feito no **QGIS 3.34**, em SIRGAS 2000 / UTM 22S (EPSG:31982), com as ferramentas da Caixa de Ferramentas de Processamento. As etapas estão no script [`qgis/ods11_campo_largo.py`](qgis/ods11_campo_largo.py), que roda no Terminal Python do QGIS, e o projeto pronto está em [`qgis/projeto/`](qgis/projeto/).

**Área de estudo:** os setores urbanos da sede ganharam um buffer de 100 m dissolvido, que junta os setores vizinhos em uma mancha só, e ficou só a maior parte. Assim saíram Ferraria (26 setores), Bateias (10) e 16 núcleos isolados da sede, que ficam longe da cidade. Ficaram 155 setores, 93.371 habitantes e 76,3 km².

### Análise 1 · Densidade demográfica por setor censitário

- **Método e parâmetros** — Calculadora de campo com `"pop" / "AREA_KM2"` e simbologia Graduado em cinco classes, com limites em 1.000, 2.000, 3.500 e 6.000 hab./km², que vieram dos quantis e foram arredondados.
- **Resultado e leitura do mapa** — No site, abra o capítulo **Mapa 1**, onde os setores sobem em 3D conforme a densidade. A média é de 1.224 hab./km², mas a cidade é bem desigual: o setor mais denso chega a 45.256 hab./km², e os 36 setores com até 1.000 hab./km² ocupam 65,6% da área e têm só 15,0% da população, nas bordas norte e leste. PDF: [Mapa 1](Mapa1_densidade_demografica_A4.pdf).

### Análise 2 · Distância até a unidade de saúde mais próxima

- **Método e parâmetros** — Buffers dissolvidos de 500 m, 1.000 m e 2.000 m. Para dar uma classe a cada setor: Centroides, depois Distância ao hub mais próximo (pontos), em metros, e Unir atributos pelo valor do campo. Classes com `CASE`: 0–500 m, 500–1.000 m, 1.000–2.000 m e mais de 2.000 m. Foram usadas as unidades de todo o recorte do OSM, para os setores da borda não ficarem com distância maior do que a real.
- **Resultado e leitura do mapa** — No capítulo **Mapa 2**, role a página para ver o buffer crescer e as linhas de distância sendo traçadas. 56,0% da população mora a até 1 km de uma clínica ou hospital (19,2% a até 500 m), e 5,1% está a mais de 2 km, nas bordas norte, noroeste e leste. A maior distância é de 2,6 km. PDF: [Mapa 2](Mapa2_acesso_saude_A4.pdf).

### Análise 3 · Distância até o equipamento de lazer mais próximo

- **Método e parâmetros** — O mesmo método da análise 2, com buffers de 400 m, 800 m e 1.600 m e classes 0–400 m, 400–800 m, 800–1.600 m e mais de 1.600 m.
- **Resultado e leitura do mapa** — No capítulo **Mapa 3**, as linhas convergem para o centro, porque quase todos os equipamentos mapeados estão ali. Só 10,2% da população mora a até 400 m de um parque, playground ou quadra, 21,8% a até 800 m, e 51,0% está a mais de 1,6 km. Na seção **Teste você mesmo** dá para escolher saúde ou lazer, mudar o raio e ver quanto da população fica coberta. PDF: [Mapa 3](Mapa3_acesso_lazer_A4.pdf).

Cruzando as análises, os setores com mais de 3.500 hab./km² que estão longe dos equipamentos somam 15.391 pessoas no caso da saúde (mais de 1 km) e 19.396 no caso do lazer (mais de 1,6 km), e seriam os primeiros lugares para investir.

## Limitações

O OSM é colaborativo e pode estar incompleto, principalmente nas praças e quadras de bairro, então uma área sem equipamento no mapa pode ser só falta de mapeamento. As distâncias são em linha reta a partir do centroide do setor, e não pelas ruas como nos indicadores da ONU, então a distância real a pé é maior. A população foi considerada toda no centroide do setor, e o estudo cobre só a mancha urbana da sede, sem os distritos.

## Produtos e créditos

- Relatório no padrão UFPR/ABNT: [Relatorio_ODS11_Campo_Largo.pdf](Relatorio_ODS11_Campo_Largo.pdf).
- Mapas em PDF, formato A4, feitos no Gerenciador de layouts do QGIS: [Mapa 1](Mapa1_densidade_demografica_A4.pdf), [Mapa 2](Mapa2_acesso_saude_A4.pdf) e [Mapa 3](Mapa3_acesso_lazer_A4.pdf).
- Mapa interativo ([`index.html`](index.html)) feito com [MapLibre GL JS](https://maplibre.org) 4.7.1 ([licença BSD-3](LICENSE-MapLibre.txt)), a partir das camadas exportadas do QGIS para GeoJSON com [`scripts/export_web.py`](scripts/export_web.py).
- Processo completo no QGIS: [`qgis/ods11_campo_largo.py`](qgis/ods11_campo_largo.py) e projeto em [`qgis/projeto/`](qgis/projeto/).
- Dados: IBGE (Censo 2022 e Malha Municipal 2024) e © colaboradores do OpenStreetMap, licença ODbL. Fonte dos layouts: Overpass (licença OFL).
