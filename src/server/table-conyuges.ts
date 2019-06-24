"use strict";
                
import {TableDefinition, TableContext} from "backend-plus";
export function conyuges(context:TableContext):TableDefinition {
    var admin=context.user.rol==='admin';
    return {
    "name": "conyuges",
    editable: admin,
    "fields": [
        {
            "name": "operativo",
            "typeName": "text",
            "nullable": false
        },
        {
            "name": "enc",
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
            "name": "f8_fin",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "conyuge",
            "typeName": "bigint",
            "nullable": false
        },
        {
            "name": "eder8_2a",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "eder8_2b",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder8_3c",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder8_6pie",
            "typeName": "bigint",
            "nullable": true
        }
    ],
    "primaryKey": [
        "operativo",
        "enc",
        "hogar",
        "p0",
        "conyuge"
    ],
    "detailTables": [
        {
            "table": "annios_conyuges",
            "fields": [
                "operativo",
                "enc",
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
                "operativo",
                "enc",
                "hogar",
                "p0"
            ]
        }
    ]
};
}