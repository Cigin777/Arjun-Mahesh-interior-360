var APP_DATA = {
  "scenes": [
    {
      "id": "0-formal-living",
      "name": "FORMAL LIVING",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -0.1443012566729749,
        "pitch": 0.023399799878935923,
        "fov": 1.417305062686052
      },
      "linkHotspots": [
        {
          "yaw": -0.9856213048139342,
          "pitch": 0.11204817377902998,
          "rotation": 0,
          "target": "2-dining"
        }
      ],
      "infoHotspots": [
        {
          "yaw": 0.9190303927728891,
          "pitch": 0.061592732875782374,
          "title": "MAIN DOOR",
          "text": "<br>"
        }
      ]
    },
    {
      "id": "1-family-living",
      "name": "FAMILY LIVING",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.39358667164569994,
        "pitch": -0.012171738108825991,
        "fov": 1.417305062686052
      },
      "linkHotspots": [
        {
          "yaw": 1.2022628860794597,
          "pitch": 0.19547341379523964,
          "rotation": 0,
          "target": "2-dining"
        },
        {
          "yaw": 0.8814691262413312,
          "pitch": 0.010084814916314855,
          "rotation": 10.995574287564278,
          "target": "0-formal-living"
        },
        {
          "yaw": 1.9412647888270262,
          "pitch": 0.09746764115573114,
          "rotation": 7.853981633974483,
          "target": "5-gf-master-bedroom-"
        },
        {
          "yaw": 1.2976681328588207,
          "pitch": -0.21796349683092942,
          "rotation": 0,
          "target": "11-upperliving"
        },
        {
          "yaw": 0.53771717038234,
          "pitch": 0.01356428241129315,
          "rotation": 4.71238898038469,
          "target": "4-common-wash"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-dining",
      "name": "DINING",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.3502872868057558,
          "pitch": 0.13968805725417788,
          "rotation": 0,
          "target": "3-kitchen"
        },
        {
          "yaw": -3.1109852192945233,
          "pitch": 0.10400227030298481,
          "rotation": 0,
          "target": "1-family-living"
        },
        {
          "yaw": -1.9323391473034448,
          "pitch": 0.08344408799441361,
          "rotation": 0,
          "target": "4-common-wash"
        },
        {
          "yaw": -1.2571136813861,
          "pitch": 0.08313400387643455,
          "rotation": 0,
          "target": "0-formal-living"
        },
        {
          "yaw": -0.05054589725524039,
          "pitch": -0.3905578679433237,
          "rotation": 0,
          "target": "11-upperliving"
        },
        {
          "yaw": 1.926385948761821,
          "pitch": 0.10972891021156528,
          "rotation": 0,
          "target": "5-gf-master-bedroom-"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-kitchen",
      "name": "KITCHEN",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.7162731057136753,
          "pitch": 0.21218416721443134,
          "rotation": 0,
          "target": "2-dining"
        },
        {
          "yaw": -1.3108342935775852,
          "pitch": 0.013862373154985619,
          "rotation": 0.7853981633974483,
          "target": "11-upperliving"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-common-wash",
      "name": "COMMON WASH",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.40610878360865144,
          "pitch": 0.18859961047187923,
          "rotation": 0,
          "target": "2-dining"
        },
        {
          "yaw": -2.1093835136329844,
          "pitch": 0.14123537986584012,
          "rotation": 4.71238898038469,
          "target": "8-gf-bedroom-2"
        }
      ],
      "infoHotspots": [
        {
          "yaw": 1.691637843467121,
          "pitch": 0.11726697200502478,
          "title": "COMMON TOILET",
          "text": "<br>"
        }
      ]
    },
    {
      "id": "5-gf-master-bedroom-",
      "name": "GF MASTER BEDROOM ",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.2707041288807517,
        "pitch": 0.04380406946928872,
        "fov": 1.417305062686052
      },
      "linkHotspots": [
        {
          "yaw": -2.820177681745662,
          "pitch": 0.08646688111984524,
          "rotation": 0,
          "target": "2-dining"
        },
        {
          "yaw": 0.8310813122832599,
          "pitch": 0.005986471400211357,
          "rotation": 0,
          "target": "6-gf-master-bedroom--mirror-unit"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-gf-master-bedroom--mirror-unit",
      "name": "GF MASTER BEDROOM  MIRROR UNIT",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -1.84486255225697,
        "pitch": 0.004171816139930229,
        "fov": 1.417305062686052
      },
      "linkHotspots": [
        {
          "yaw": 1.9772418840230959,
          "pitch": 0.07851526839930756,
          "rotation": 0,
          "target": "7-gf-master-bedroom-toilet"
        },
        {
          "yaw": 0.34801587499559083,
          "pitch": 0.035236655333537925,
          "rotation": 0,
          "target": "5-gf-master-bedroom-"
        },
        {
          "yaw": 0.6088429552800836,
          "pitch": 0.012509298196839325,
          "rotation": 0,
          "target": "2-dining"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-gf-master-bedroom-toilet",
      "name": "GF MASTER BEDROOM TOILET",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -0.33501587458322746,
        "pitch": 0.045739138509857113,
        "fov": 1.417305062686052
      },
      "linkHotspots": [
        {
          "yaw": 0.9437352416450544,
          "pitch": 0.21000593123882183,
          "rotation": 0,
          "target": "6-gf-master-bedroom--mirror-unit"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-gf-bedroom-2",
      "name": "GF BEDROOM 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.1638590549318053,
        "pitch": 0.03893695063936775,
        "fov": 1.417305062686052
      },
      "linkHotspots": [
        {
          "yaw": 0.7016937922387125,
          "pitch": 0.043525990887388843,
          "rotation": 1.5707963267948966,
          "target": "9-gf-bedroom-2-mirror-unit-"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "9-gf-bedroom-2-mirror-unit-",
      "name": "GF BEDROOM 2 MIRROR UNIT ",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.503599502881146,
          "pitch": 0.025194739193018734,
          "rotation": 4.71238898038469,
          "target": "8-gf-bedroom-2"
        },
        {
          "yaw": 1.8549573104696941,
          "pitch": 0.13721849714477585,
          "rotation": 0,
          "target": "4-common-wash"
        },
        {
          "yaw": -0.7593124418983646,
          "pitch": 0.2803181834565329,
          "rotation": 4.71238898038469,
          "target": "10-gf-bedroom-2-toilet"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "10-gf-bedroom-2-toilet",
      "name": "GF BEDROOM 2 TOILET",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.891291900496709,
          "pitch": 0.17449139673786362,
          "rotation": 0,
          "target": "9-gf-bedroom-2-mirror-unit-"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "11-upperliving",
      "name": "UPPERLIVING",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -3.0742649817083603,
        "pitch": 0.024016439115651878,
        "fov": 1.417305062686052
      },
      "linkHotspots": [
        {
          "yaw": -2.9764393577538986,
          "pitch": 0.1867757806481034,
          "rotation": 3.141592653589793,
          "target": "2-dining"
        },
        {
          "yaw": -1.4659707332158902,
          "pitch": 0.03697210951094654,
          "rotation": 0,
          "target": "15-ff-bedroom-2"
        },
        {
          "yaw": 1.3134821559599388,
          "pitch": 0.039412978769835405,
          "rotation": 0,
          "target": "12-ff-masterbedroom-"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -1.9265506843212616,
          "pitch": 0.04443510948501839,
          "title": "TOWARDS OPEN TERRACE",
          "text": "<br>"
        }
      ]
    },
    {
      "id": "12-ff-masterbedroom-",
      "name": "FF MASTERBEDROOM ",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.18523343559146532,
        "pitch": 0.024325468079467782,
        "fov": 1.417305062686052
      },
      "linkHotspots": [
        {
          "yaw": 0.37773514278565656,
          "pitch": 0.012066044343436388,
          "rotation": 0,
          "target": "13-ff-masterbedroom-mirror-unit"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "13-ff-masterbedroom-mirror-unit",
      "name": "FF MASTERBEDROOM MIRROR UNIT",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.91577518979547,
          "pitch": 0.027396004666549345,
          "rotation": 4.71238898038469,
          "target": "12-ff-masterbedroom-"
        },
        {
          "yaw": -1.610806854541309,
          "pitch": 0.0810269460110895,
          "rotation": 0,
          "target": "14-ff-master-bedroom-toilet"
        },
        {
          "yaw": 1.7570205037493043,
          "pitch": 0.006849561710790653,
          "rotation": 0,
          "target": "11-upperliving"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "14-ff-master-bedroom-toilet",
      "name": "FF MASTER BEDROOM TOILET",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.731829545885379,
          "pitch": 0.08036178837810404,
          "rotation": 0,
          "target": "13-ff-masterbedroom-mirror-unit"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "15-ff-bedroom-2",
      "name": "FF BEDROOM 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.268913694903123,
        "pitch": 0.014581913899988308,
        "fov": 1.417305062686052
      },
      "linkHotspots": [
        {
          "yaw": 0.7700202749116247,
          "pitch": 0.050382727088383206,
          "rotation": 0,
          "target": "16-ff-bedroom-2-mirror-unit"
        },
        {
          "yaw": -2.704582072330794,
          "pitch": 0.20169976170825343,
          "rotation": 0,
          "target": "11-upperliving"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "16-ff-bedroom-2-mirror-unit",
      "name": "FF BEDROOM 2 MIRROR UNIT",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -1.9157062670033191,
        "pitch": -0.00938658631485012,
        "fov": 1.417305062686052
      },
      "linkHotspots": [
        {
          "yaw": 0.3295229577162644,
          "pitch": 0.0442683532455419,
          "rotation": 0,
          "target": "15-ff-bedroom-2"
        },
        {
          "yaw": 0.6007308746110986,
          "pitch": 0.0377621760221043,
          "rotation": 0,
          "target": "11-upperliving"
        },
        {
          "yaw": 1.843048089224328,
          "pitch": 0.0893923547033495,
          "rotation": 0,
          "target": "17-ff-bedroom-2-toilet"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "17-ff-bedroom-2-toilet",
      "name": "FF BEDROOM 2 TOILET",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.975763129058051,
          "pitch": 0.12278504946106672,
          "rotation": 0,
          "target": "16-ff-bedroom-2-mirror-unit"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "ARJUN MAHESH RESIDENCE",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
