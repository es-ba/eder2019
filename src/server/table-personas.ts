"use strict";
                
import {TableDefinition, TableContext} from "backend-plus";
export function personas(context:TableContext):TableDefinition {
    var admin=context.user.rol==='admin';
    return {
    "name": "personas",
    "fields": [
        {
            "name": "p0",
            "typeName": "bigint"
        },
        {
            "name": "p1",
            "typeName": "bigint"
        },
        {
            "name": "p2",
            "typeName": "bigint"
        },
        {
            "name": "p3a",
            "typeName": "bigint"
        },
        {
            "name": "p3b",
            "typeName": "bigint"
        },
        {
            "name": "seleccion",
            "typeName": "bigint"
        },
        {
            "name": "p4",
            "typeName": "bigint"
        },
        {
            "name": "e2",
            "typeName": "bigint"
        },
        {
            "name": "e6a",
            "typeName": "bigint"
        },
        {
            "name": "e12a",
            "typeName": "bigint"
        },
        {
            "name": "e13",
            "typeName": "bigint"
        },
        {
            "name": "e16a",
            "typeName": "bigint"
        },
        {
            "name": "ti1",
            "typeName": "bigint"
        },
        {
            "name": "ti2",
            "typeName": "bigint"
        },
        {
            "name": "ti3",
            "typeName": "bigint"
        },
        {
            "name": "ti4",
            "typeName": "bigint"
        },
        {
            "name": "ti6",
            "typeName": "bigint"
        },
        {
            "name": "ti7",
            "typeName": "bigint"
        },
        {
            "name": "eder0191_1mes",
            "typeName": "bigint"
        },
        {
            "name": "eder0191_1annio",
            "typeName": "bigint"
        },
        {
            "name": "eder0192_1",
            "typeName": "bigint"
        },
        {
            "name": "eder0192_1_2_esp",
            "typeName": "bigint"
        },
        {
            "name": "eder0192_1_3_esp",
            "typeName": "bigint"
        },
        {
            "name": "eder0192_1_4_esp",
            "typeName": "bigint"
        },
        {
            "name": "eder0192_2",
            "typeName": "bigint"
        },
        {
            "name": "lug_r",
            "typeName": "bigint"
        },
        {
            "name": "eder0193_1",
            "typeName": "bigint"
        },
        {
            "name": "viv_p",
            "typeName": "bigint"
        },
        {
            "name": "eder0194_1",
            "typeName": "bigint"
        },
        {
            "name": "eder0194_3b",
            "typeName": "bigint"
        },
        {
            "name": "eder0194_6",
            "typeName": "bigint"
        },
        {
            "name": "eder0194_7",
            "typeName": "bigint"
        },
        {
            "name": "edu",
            "typeName": "bigint"
        },
        {
            "name": "eder0195_1",
            "typeName": "bigint"
        },
        {
            "name": "mer_t",
            "typeName": "bigint"
        },
        {
            "name": "eder0196_1",
            "typeName": "bigint"
        },
        {
            "name": "tra_nr",
            "typeName": "bigint"
        },
        {
            "name": "eder0197_1",
            "typeName": "bigint"
        },
        {
            "name": "eder0197_1a",
            "typeName": "bigint"
        },
        {
            "name": "eder0197_2",
            "typeName": "bigint"
        },
        {
            "name": "eder0197_2b",
            "typeName": "bigint"
        },
        {
            "name": "fam_o",
            "typeName": "bigint"
        },
        {
            "name": "eder0198_1",
            "typeName": "bigint"
        },
        {
            "name": "f_cony",
            "typeName": "bigint"
        },
        {
            "name": "fam_p",
            "typeName": "bigint"
        },
        {
            "name": "eder01910_1",
            "typeName": "bigint"
        },
        {
            "name": "eder01910_1a",
            "typeName": "bigint"
        },
        {
            "name": "f_hijos",
            "typeName": "bigint"
        },
        {
            "name": "antic",
            "typeName": "bigint"
        },
        {
            "name": "eder01912_1/1",
            "typeName": "bigint"
        },
        {
            "name": "eder01912_1/2",
            "typeName": "bigint"
        },
        {
            "name": "eder01912_1/3",
            "typeName": "bigint"
        },
        {
            "name": "eder01912_1/4",
            "typeName": "bigint"
        },
        {
            "name": "eder01912_1/5",
            "typeName": "bigint"
        },
        {
            "name": "eder01912_1/6",
            "typeName": "bigint"
        },
        {
            "name": "eder01912_3",
            "typeName": "bigint"
        },
        {
            "name": "disc",
            "typeName": "bigint"
        },
        {
            "name": "eder01913_1",
            "typeName": "bigint"
        },
        {
            "name": "esp13_1_2",
            "typeName": "bigint"
        },
        {
            "name": "esp13_1_3",
            "typeName": "bigint"
        },
        {
            "name": "esp13_1_4",
            "typeName": "bigint"
        },
        {
            "name": "eder01913_2",
            "typeName": "bigint"
        },
        {
            "name": "eder01913_3",
            "typeName": "bigint"
        },
        {
            "name": "eder01913_4",
            "typeName": "bigint"
        },
        {
            "name": "eder01913_5",
            "typeName": "bigint"
        },
        {
            "name": "eder01913_6",
            "typeName": "bigint"
        },
        {
            "name": "eder01913_7",
            "typeName": "bigint"
        },
        {
            "name": "eder01913_8",
            "typeName": "bigint"
        },
        {
            "name": "eder01913_9",
            "typeName": "bigint"
        },
        {
            "name": "eder01914_1",
            "typeName": "bigint"
        },
        {
            "name": "esp14_1_2",
            "typeName": "bigint"
        },
        {
            "name": "esp_14_1_3",
            "typeName": "bigint"
        },
        {
            "name": "esp_14_1_4",
            "typeName": "bigint"
        },
        {
            "name": "eder01914_2",
            "typeName": "bigint"
        },
        {
            "name": "eder01914_3",
            "typeName": "bigint"
        },
        {
            "name": "eder01914_4",
            "typeName": "bigint"
        },
        {
            "name": "eder01914_5",
            "typeName": "bigint"
        },
        {
            "name": "eder01914_6",
            "typeName": "bigint"
        },
        {
            "name": "eder01914_7",
            "typeName": "bigint"
        },
        {
            "name": "eder01914_8",
            "typeName": "bigint"
        },
        {
            "name": "eder01914_9",
            "typeName": "bigint"
        },
        {
            "name": "eder01914_10",
            "typeName": "bigint"
        },
        {
            "name": "eder01914_11",
            "typeName": "bigint"
        },
        {
            "name": "eder01914_12",
            "typeName": "bigint"
        },
        {
            "name": "observaciones",
            "typeName": "bigint"
        },
        {
            "name": "ti5",
            "typeName": "bigint"
        }
    ],
    "primaryKey": [
        "id_caso",
        "hogar",
        "p0"
    ],
    "detailTables": [
        {
            "table": "conyuges",
            "fields": [
                "id_caso",
                "hogar",
                "p0"
            ],
            "abr": "c"
        },
        {
            "table": "hijos",
            "fields": [
                "id_caso",
                "hogar",
                "p0"
            ],
            "abr": "h"
        },
        {
            "table": "visitas_personas",
            "fields": [
                "id_caso",
                "hogar",
                "p0"
            ],
            "abr": "v"
        },
        {
            "table": "annios_personas",
            "fields": [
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
                "id_caso",
                "hogar"
            ]
        }
    ]
};
}