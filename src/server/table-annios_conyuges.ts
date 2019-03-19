"use strict";
                
import {TableDefinition, TableContext} from "backend-plus";
export function annios_conyuges(context:TableContext):TableDefinition {
    var admin=context.user.rol==='admin';
    return {
    "name": "annios_conyuges",
    "fields": [
        {
            "name": "eder0198a",
            "typeName": "bigint"
        },
        {
            "name": "eder0198b",
            "typeName": "bigint"
        },
        {
            "name": "eder0198_3",
            "typeName": "bigint"
        },
        {
            "name": "eder0198_4",
            "typeName": "bigint"
        },
        {
            "name": "eder0198_5",
            "typeName": "bigint"
        },
        {
            "name": "eder0198_6",
            "typeName": "bigint"
        }
    ],
    "primaryKey": [
        "id_caso",
        "hogar",
        "p0",
        "conyuge",
        "8a"
    ],
    "detailTables": [],
    "foreignKeys": [
        {
            "references": "conyuges",
            "fields": [
                "id_caso",
                "hogar",
                "p0",
                "conyuge"
            ]
        }
    ]
};
}