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
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "p2",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "p3a",
            "typeName": "bigint",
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
            "name": "ti1",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "ti2",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "ti3",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "ti4",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "ti6",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "ti7",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0191_1mes",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0191_1annio",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0192_1",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0192_1_2_esp",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0192_1_3_esp",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0192_1_4_esp",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0192_2",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "lug_r",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0193_1",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "viv_p",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0194_1",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0194_3b",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0194_6",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0194_7",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "edu",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0195_1",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "mer_t",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0196_1",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "tra_nr",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0197_1",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0197_1a",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0197_2",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0197_2b",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "fam_o",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0198_1",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "f_cony",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "fam_p",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder01910_1",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder01910_1a",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "f_hijos",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "antic",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder01912_1/1",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder01912_1/2",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder01912_1/3",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder01912_1/4",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder01912_1/5",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder01912_1/6",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder01912_3",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "disc",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder01913_1",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "esp13_1_2",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "esp13_1_3",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "esp13_1_4",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder01913_2",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder01913_3",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder01913_4",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder01913_5",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder01913_6",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder01913_7",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder01913_8",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder01913_9",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder01914_1",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "esp14_1_2",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "esp_14_1_3",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "esp_14_1_4",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder01914_2",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder01914_3",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder01914_4",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder01914_5",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder01914_6",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder01914_7",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder01914_8",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder01914_9",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder01914_10",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder01914_11",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder01914_12",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "observaciones",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "ti5",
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