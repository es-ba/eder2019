"use strict";
                
import {TableDefinition, TableContext} from "backend-plus";
export function hijos(context:TableContext):TableDefinition {
    var admin=context.user.rol==='admin';
    return {
    "name": "hijos",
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
            "name": "hijo",
            "typeName": "bigint",
            "nullable": false
        },
        {
            "name": "eder01910_2a",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder01910_2b",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder01910_3",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder01910_4",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder01910_5",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder01910_6",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0192_esp",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "h_hijos",
            "typeName": "bigint",
            "nullable": true
        }
    ],
    "primaryKey": [
        "operativo",
        "id_caso",
        "hogar",
        "p0",
        "hijo"
    ],
    "detailTables": [
        {
            "table": "annios_hijos",
            "fields": [
                "operativo",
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
                "operativo",
                "id_caso",
                "hogar",
                "p0"
            ]
        }
    ]
};
}