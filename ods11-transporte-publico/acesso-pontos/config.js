const config = {
  "meta": {
    "title": "Acesso a pontos de ônibus",
    "generatedAt": "2026-11-30T22:33:07-03:00"
  },
  "display": {
    "sizeMode": "fullscreen",
    "responsive": true,
    "initialView": {
      "mode": "autoFit"
    },
    "minZoom": 11,
    "maxZoom": 17,
    "basemap": "gsi_pale",
    "basemapEnabled": false,
    "searchEnabled": false,
    "featureTableEnabled": false,
    "filterEnabled": false,
    "popupTrigger": "click",
    "attribution": "",
    "popupShowEmpty": false,
    "popupLinkifyUrls": false,
    "popupLinks": null,
    "selection": null,
    "thinning": null,
    "scaleBar": null
  },
  "theme": {
    "titleColor": "#ffffff",
    "headerBgColor": "#c0bfbc",
    "fontFamily": null
  },
  "layers": [
    {
      "id": "layer_0",
      "label": "Limites municipais",
      "defaultVisible": true,
      "showPopup": false,
      "geojsonKey": "layer_0",
      "groupPath": [],
      "fieldAliases": {},
      "minZoom": null,
      "maxZoom": null,
      "filterFields": []
    },
    {
      "id": "layer_1",
      "label": "Áreas de ponderação",
      "defaultVisible": true,
      "showPopup": true,
      "geojsonKey": "layer_1",
      "groupPath": [],
      "fieldAliases": {},
      "minZoom": null,
      "maxZoom": null,
      "filterFields": []
    },
    {
      "id": "layer_2",
      "label": "Mais de 300 metros",
      "defaultVisible": true,
      "showPopup": false,
      "geojsonKey": "layer_2",
      "groupPath": [
        "Concentração de domicílios pela distância do ponto de ônibus mais próximo"
      ],
      "fieldAliases": {},
      "minZoom": null,
      "maxZoom": null,
      "filterFields": []
    },
    {
      "id": "layer_3",
      "label": "Mais de 500 metros",
      "defaultVisible": true,
      "showPopup": false,
      "geojsonKey": "layer_3",
      "groupPath": [
        "Concentração de domicílios pela distância do ponto de ônibus mais próximo"
      ],
      "fieldAliases": {},
      "minZoom": null,
      "maxZoom": null,
      "filterFields": []
    }
  ]
};
