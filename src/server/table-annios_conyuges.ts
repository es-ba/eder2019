"use strict";
                
import {TableDefinition, TableContext} from "backend-plus";
export function annios_conyuges(context:TableContext):TableDefinition {
    var admin=context.user.rol==='admin';
    return {
    "name": "annios_conyuges",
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
            "name": "conyuge",
            "typeName": "bigint",
            "nullable": false
        },
        {
            "name": "annio_c",
            "typeName": "bigint",
            "nullable": false
        },
        {
            "name": "eder0198b",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0198_3",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0198_4",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0198_5",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder0198_6",
            "typeName": "bigint",
            "nullable": true
        }
    ],
    "primaryKey": [
        "operativo",
        "id_caso",
        "hogar",
        "p0",
        "conyuge",
        "annio_c"
    ],
    "detailTables": [],
    "foreignKeys": [
        {
            "references": "conyuges",
            "fields": [
                "operativo",
                "id_caso",
                "hogar",
                "p0",
                "conyuge"
            ]
        }
    ]
};
}