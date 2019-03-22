"use strict";
                
import {TableDefinition, TableContext} from "backend-plus";
export function annios_personas(context:TableContext):TableDefinition {
    var admin=context.user.rol==='admin';
    return {
    "name": "annios_personas",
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
            "name": "annio_p",
            "typeName": "bigint",
            "nullable": false
        },
        {
            "name": "eder0192b",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0192_3",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0192_3_2_esp",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0192_3_3_esp",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0192_3_4_esp",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0193a",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0193b",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0193_2",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0193_3",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0193_4",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0193_5",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0193_6",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0193_7",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0194a",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0194b",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0194_2",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0194_3",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0194_4",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0195_2a",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0195_2b",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0195_3",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0195_4",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0195_5",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0195_6",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0195_7",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0195_8",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0195_9",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0195_10",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0196a",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0196b",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0196_2a",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0196_2b",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0196_2c",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0196_2d",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0196_2e",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0196_3",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0197a",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0197b",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0197_3",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0197_4",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0197_5",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0197_6",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0199a",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0199b",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0199_1",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0199_2",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0199_3",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder01911a",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder01911b",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder01911_1",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder01912a",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder01912b",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder01912_2a",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder01912_2b",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder01912_2c",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder01912_2d",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder01912_2e",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder01912_2f",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder01912_4",
            "typeName": "bigint",
            "nullable": true
        }
    ],
    "primaryKey": [
        "operativo",
        "id_caso",
        "hogar",
        "p0",
        "annio_p"
    ],
    "detailTables": [],
    "foreignKeys": [
        {
            "references": "personas",
            "fields": [
                "operativo",
                "id_caso",
                "hogar",
                "p0"
            ]
        }
    ]
};
}