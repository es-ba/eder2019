"use strict";
                
import {TableDefinition, TableContext} from "backend-plus";
export function hijos(context:TableContext):TableDefinition {
    var admin=context.user.rol==='admin';
    return {
    "name": "hijos",
    "fields": [
        {
            "name": "hijo",
            "typeName": "bigint"
        },
        {
            "name": "eder01910_2a",
            "typeName": "bigint"
        },
        {
            "name": "eder01910_2b",
            "typeName": "bigint"
        },
        {
            "name": "eder01910_3",
            "typeName": "bigint"
        },
        {
            "name": "eder01910_4",
            "typeName": "bigint"
        },
        {
            "name": "eder01910_5",
            "typeName": "bigint"
        },
        {
            "name": "eder01910_6",
            "typeName": "bigint"
        },
        {
            "name": "eder0192_esp",
            "typeName": "bigint"
        },
        {
            "name": "h_hijos",
            "typeName": "bigint"
        }
    ],
    "primaryKey": [
        "id_caso",
        "hogar",
        "p0",
        "hijo"
    ],
    "detailTables": [
        {
            "table": "annios_hijos",
            "fields": [
                "id_caso",
                "hogar",
                "p0",
                "hijo"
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