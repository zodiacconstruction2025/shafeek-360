var APP_DATA = {
  "scenes": [
    {
      "id": "0-living",
      "name": "LIVING",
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
        "yaw": 0.6444143259817459,
        "pitch": 0.11255184117137063,
        "fov": 1.014731654288966
      },
      "linkHotspots": [
        {
          "yaw": 2.816749963351117,
          "pitch": 0.024370230048363695,
          "rotation": 0,
          "target": "1-wash-area"
        },
        {
          "yaw": -2.543670688805392,
          "pitch": 0.0936473585259705,
          "rotation": 2.356194490192345,
          "target": "2-dining"
        },
        {
          "yaw": 3.013840613125322,
          "pitch": 0.33754210336335433,
          "rotation": 3.141592653589793,
          "target": "3-hall"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-wash-area",
      "name": "WASH AREA",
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
        "yaw": 0.004406629307355914,
        "pitch": -0.009659537588792233,
        "fov": 0.8891705343131804
      },
      "linkHotspots": [
        {
          "yaw": 1.3914052272593302,
          "pitch": 0.16387694071901748,
          "rotation": 0,
          "target": "2-dining"
        },
        {
          "yaw": 2.596000309651987,
          "pitch": 0.1989592181642088,
          "rotation": 0,
          "target": "0-living"
        },
        {
          "yaw": 0.8599810176138227,
          "pitch": 0.6176541179903783,
          "rotation": 1.5707963267948966,
          "target": "3-hall"
        },
        {
          "yaw": -1.7408551652301885,
          "pitch": 0.05554014450608058,
          "rotation": 0,
          "target": "6-master-bed"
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
        "yaw": 0,
        "pitch": 0,
        "fov": 1.38217411905719
      },
      "linkHotspots": [
        {
          "yaw": 0.360959549948209,
          "pitch": 0.0973328933077866,
          "rotation": 1.5707963267948966,
          "target": "1-wash-area"
        },
        {
          "yaw": -0.07410551151043343,
          "pitch": -1.127274186176642,
          "rotation": 7.853981633974483,
          "target": "5-first-floor"
        },
        {
          "yaw": -0.6537260276293075,
          "pitch": 0.12971065976372387,
          "rotation": 4.71238898038469,
          "target": "0-living"
        },
        {
          "yaw": -0.08418258062075878,
          "pitch": 0.024335051012787545,
          "rotation": 4.71238898038469,
          "target": "6-master-bed"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-hall",
      "name": "HALL",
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
        "yaw": -0.03222146311374274,
        "pitch": -0.022263207286824738,
        "fov": 1.38217411905719
      },
      "linkHotspots": [
        {
          "yaw": 0.019982559342341943,
          "pitch": 0.1258785013961532,
          "rotation": 2.356194490192345,
          "target": "0-living"
        },
        {
          "yaw": -0.2551488491125973,
          "pitch": -0.41235219194950723,
          "rotation": 0,
          "target": "4-study-area"
        },
        {
          "yaw": -0.3720515082068889,
          "pitch": -1.1521382642882614,
          "rotation": 0,
          "target": "5-first-floor"
        },
        {
          "yaw": 1.0514653545594275,
          "pitch": 0.022149393524220073,
          "rotation": 4.71238898038469,
          "target": "6-master-bed"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-study-area",
      "name": "STUDY AREA",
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
        "yaw": -0.006712804815391493,
        "pitch": 0.28942169472877666,
        "fov": 1.38217411905719
      },
      "linkHotspots": [
        {
          "yaw": -1.741944791814488,
          "pitch": 0.16325766452779966,
          "rotation": 1.5707963267948966,
          "target": "5-first-floor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-first-floor",
      "name": "FIRST FLOOR",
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
        "yaw": 2.332158396194677,
        "pitch": 0.022396195888676473,
        "fov": 1.38217411905719
      },
      "linkHotspots": [
        {
          "yaw": -0.06272026485298099,
          "pitch": 1.2287988882788383,
          "rotation": 3.141592653589793,
          "target": "2-dining"
        },
        {
          "yaw": 1.9752685564587598,
          "pitch": 0.2368807156120507,
          "rotation": 4.71238898038469,
          "target": "4-study-area"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-master-bed",
      "name": "MASTER BED",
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
        "yaw": 0,
        "pitch": 0,
        "fov": 1.042141904371457
      },
      "linkHotspots": [
        {
          "yaw": -2.5503595395072907,
          "pitch": 0.11003366181067875,
          "rotation": 0,
          "target": "3-hall"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-kids-room",
      "name": "KIDS ROOM",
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
        "yaw": 0,
        "pitch": 0,
        "fov": 1.38217411905719
      },
      "linkHotspots": [
        {
          "yaw": 1.6276559439088718,
          "pitch": 0.3810748601387246,
          "rotation": 0,
          "target": "8-mirror-unit"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-mirror-unit",
      "name": "MIRROR UNIT",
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
        "yaw": 0,
        "pitch": 0,
        "fov": 1.38217411905719
      },
      "linkHotspots": [
        {
          "yaw": 0.7745461696661096,
          "pitch": 0.05520850415369338,
          "rotation": 0,
          "target": "3-hall"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "SHAHEEF NADUVATTAM",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
