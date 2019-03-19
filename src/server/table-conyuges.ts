"use strict";
                
import {TableDefinition, TableContext} from "backend-plus";
export function conyuges(context:TableContext):TableDefinition {
    var admin=context.user.rol==='admin';
    return {
    "name": "conyuges",
    "fields": [
        {
            "name": "conyuge",
            "typeName": "bigint"
        },
        {
            "name": "eder0198_2a",
            "typeName": "bigint"
        },
        {
            "name": "eder0198_2b",
            "typeName": "bigint"
        },
        {
            "name": "t_cony",
            "typeName": "bigint"
        }
    ],
    "primaryKey": [
        "id_caso",
        "hogar",
        "p0",
        "conyuge"
    ],
    "detailTables": [
        {
            "table": "annios_conyuges",
            "fields": [
                "id_caso",
                "hogar",
                "p0",
                "conyuge"
            ],
            "abr": "a"
        }
    ],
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