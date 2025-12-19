var APP_DATA = {
  "scenes": [
    {
      "id": "0-x1",
      "name": "x1",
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
          "yaw": -1.49603177413894,
          "pitch": 0.07903896020127732,
          "rotation": 0.7853981633974483,
          "target": "1-x2-add"
        },
        {
          "yaw": 1.115281283056703,
          "pitch": 0.07573749054116163,
          "rotation": 5.497787143782138,
          "target": "2-x3-x"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-x2-add",
      "name": "x2-add",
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
          "yaw": 2.8657383329899453,
          "pitch": 0.059003609417082714,
          "rotation": 11.780972450961727,
          "target": "0-x1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-x3-x",
      "name": "x3-x",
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
          "yaw": 0.5913214735454364,
          "pitch": 0.054263096272322286,
          "rotation": 0.7853981633974483,
          "target": "0-x1"
        },
        {
          "yaw": -2.1909793463093976,
          "pitch": 0.20625753876774233,
          "rotation": 5.497787143782138,
          "target": "1-x2-add"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
