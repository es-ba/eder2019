"use strict";
                
import {TableDefinition, TableContext} from "backend-plus";
export function annios_personas(context:TableContext):TableDefinition {
    var admin=context.user.rol==='admin';
    return {
    "name": "annios_personas",
    "fields": [
        {
            "name": "eder0192a",
            "typeName": "bigint"
        },
        {
            "name": "eder0192b",
            "typeName": "bigint"
        },
        {
            "name": "eder0192_3",
            "typeName": "bigint"
        },
        {
            "name": "eder0192_3_2_esp",
            "typeName": "bigint"
        },
        {
            "name": "eder0192_3_3_esp",
            "typeName": "bigint"
        },
        {
            "name": "eder0192_3_4_esp",
            "typeName": "bigint"
        },
        {
            "name": "eder0193a",
            "typeName": "bigint"
        },
        {
            "name": "eder0193b",
            "typeName": "bigint"
        },
        {
            "name": "eder0193_2",
            "typeName": "bigint"
        },
        {
            "name": "eder0193_3",
            "typeName": "bigint"
        },
        {
            "name": "eder0193_4",
            "typeName": "bigint"
        },
        {
            "name": "eder0193_5",
            "typeName": "bigint"
        },
        {
            "name": "eder0193_6",
            "typeName": "bigint"
        },
        {
            "name": "eder0193_7",
            "typeName": "bigint"
        },
        {
            "name": "eder0194a",
            "typeName": "bigint"
        },
        {
            "name": "eder0194b",
            "typeName": "bigint"
        },
        {
            "name": "eder0194_2",
            "typeName": "bigint"
        },
        {
            "name": "eder0194_3",
            "typeName": "bigint"
        },
        {
            "name": "eder0194_4",
            "typeName": "bigint"
        },
        {
            "name": "eder0195_2a",
            "typeName": "bigint"
        },
        {
            "name": "eder0195_2b",
            "typeName": "bigint"
        },
        {
            "name": "eder0195_3",
            "typeName": "bigint"
        },
        {
            "name": "eder0195_4",
            "typeName": "bigint"
        },
        {
            "name": "eder0195_5",
            "typeName": "bigint"
        },
        {
            "name": "eder0195_6",
            "typeName": "bigint"
        },
        {
            "name": "eder0195_7",
            "typeName": "bigint"
        },
        {
            "name": "eder0195_8",
            "typeName": "bigint"
        },
        {
            "name": "eder0195_9",
            "typeName": "bigint"
        },
        {
            "name": "eder0195_10",
            "typeName": "bigint"
        },
        {
            "name": "eder0196a",
            "typeName": "bigint"
        },
        {
            "name": "eder0196b",
            "typeName": "bigint"
        },
        {
            "name": "eder0196_2a",
            "typeName": "bigint"
        },
        {
            "name": "eder0196_2b",
            "typeName": "bigint"
        },
        {
            "name": "eder0196_2c",
            "typeName": "bigint"
        },
        {
            "name": "eder0196_2d",
            "typeName": "bigint"
        },
        {
            "name": "eder0196_2e",
            "typeName": "bigint"
        },
        {
            "name": "eder0196_3",
            "typeName": "bigint"
        },
        {
            "name": "eder0197a",
            "typeName": "bigint"
        },
        {
            "name": "eder0197b",
            "typeName": "bigint"
        },
        {
            "name": "eder0197_3",
            "typeName": "bigint"
        },
        {
            "name": "eder0197_4",
            "typeName": "bigint"
        },
        {
            "name": "eder0197_5",
            "typeName": "bigint"
        },
        {
            "name": "eder0197_6",
            "typeName": "bigint"
        },
        {
            "name": "eder0199a",
            "typeName": "bigint"
        },
        {
            "name": "eder0199b",
            "typeName": "bigint"
        },
        {
            "name": "eder0199_1",
            "typeName": "bigint"
        },
        {
            "name": "eder0199_2",
            "typeName": "bigint"
        },
        {
            "name": "eder0199_3",
            "typeName": "bigint"
        },
        {
            "name": "eder01911a",
            "typeName": "bigint"
        },
        {
            "name": "eder01911b",
            "typeName": "bigint"
        },
        {
            "name": "eder01911_1",
            "typeName": "bigint"
        },
        {
            "name": "eder01912a",
            "typeName": "bigint"
        },
        {
            "name": "eder01912b",
            "typeName": "bigint"
        },
        {
            "name": "eder01912_2a",
            "typeName": "bigint"
        },
        {
            "name": "eder01912_2b",
            "typeName": "bigint"
        },
        {
            "name": "eder01912_2c",
            "typeName": "bigint"
        },
        {
            "name": "eder01912_2d",
            "typeName": "bigint"
        },
        {
            "name": "eder01912_2e",
            "typeName": "bigint"
        },
        {
            "name": "eder01912_2f",
            "typeName": "bigint"
        },
        {
            "name": "eder01912_4",
            "typeName": "bigint"
        }
    ],
    "primaryKey": [
        "id_caso",
        "hogar",
        "p0",
        "2a"
    ],
    "detailTables": [],
    "foreignKeys": [
        {
            "references": "personas",
            "fields": [
                "id_caso",
                "hogar",
                "p0"
            ]
        }
    ]
};
}