"use strict";
                
import {TableDefinition, TableContext} from "backend-plus";
export function personas(context:TableContext):TableDefinition {
    var admin=context.user.rol==='admin';
    return {
    "name": "personas",
    "fields": [
        {
            "name": "operativo",
            "typeName": "text",
            "nullable": false
        },
        {
            "name": "id_caso",
            "typeName": "text",
            "nullable": false
        },
        {
            "name": "hogar",
            "typeName": "bigint",
            "nullable": false
        },
        {
            "name": "p0",
            "typeName": "bigint",
            "nullable": false
        },
        {
            "name": "p1",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "p2",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "p3a",
            "typeName": "date",
            "nullable": true
        },
        {
            "name": "p3b",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "seleccion",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "p4",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "e2",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "e6a",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "e12a",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "e13",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "e16a",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "ti7",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "ti1",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "ti2",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "ti3",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "ti4",
            "typeName": "interval",
            "nullable": true
        },
        {
            "name": "ti6",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder1_1mes",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder1_1annio",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "retro",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder13_1",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "esp13_1_2",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "esp13_1_3",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "esp13_1_4",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "eder13_2",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder13_3",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder13_4",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder13_5",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder13_6",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "eder13_7",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "eder13_8",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder13_9",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "eder14_1",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "esp14_1_2",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "esp_14_1_3",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "esp_14_1_4",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "eder14_2",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder14_3",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder14_4",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder14_5",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder14_6",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "eder14_7",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "eder14_8",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder14_9",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "eder14_10",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder14_11",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder14_12",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "observaciones",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "ti5",
            "typeName": "interval",
            "nullable": true
        },
        {
            "name": "eder2_1",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder2_1_2_esp",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "eder2_1_3_esp",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "eder2_1_4_esp",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "eder2_2",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder3_1",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder4_1",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder4_3b",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder4_6",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder4_7",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder5_1",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder5_10_dis",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder6_1",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder6_2a_dis",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder6_2b_dis",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder6_2c_dis",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder6_2d_dis",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder6_2e_dis",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder6_3_dis",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder7_1",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder7_1a",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder7_2",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder7_2b",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder7_3_dis",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder7_4_dis",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder7_5_dis",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder7_6_dis",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder7_7_dis",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder8_1",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "f_cony",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder9_1_dis",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder9_2_dis",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder9_3_dis",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder10_1",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder10_1a",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "f_hijos",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder12_1/1",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder12_1/2",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder12_1/3",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder12_1/4",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder12_1/5",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder12_1/6",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder12_3",
            "typeName": "bigint",
            "nullable": true
        }
    ],
    "primaryKey": [
        "operativo",
        "id_caso",
        "hogar",
        "p0"
    ],
    "detailTables": [
        {
            "table": "conyuges",
            "fields": [
                "operativo",
                "id_caso",
                "hogar",
                "p0"
            ],
            "abr": "c"
        },
        {
            "table": "hijos",
            "fields": [
                "operativo",
                "id_caso",
                "hogar",
                "p0"
            ],
            "abr": "h"
        },
        {
            "table": "visitas_personas",
            "fields": [
                "operativo",
                "id_caso",
                "hogar",
                "p0"
            ],
            "abr": "v"
        },
        {
            "table": "annios_personas",
            "fields": [
                "operativo",
                "id_caso",
                "hogar",
                "p0"
            ],
            "abr": "a"
        }
    ],
    "foreignKeys": [
        {
            "references": "hogares",
            "fields": [
                "operativo",
                "id_caso",
                "hogar"
            ]
        }
    ]
};
}