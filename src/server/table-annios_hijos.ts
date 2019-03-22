"use strict";
                
import {TableDefinition, TableContext} from "backend-plus";
export function annios_hijos(context:TableContext):TableDefinition {
    var admin=context.user.rol==='admin';
    return {
    "name": "annios_hijos",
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
            "name": "annio_h",
            "typeName": "bigint",
            "nullable": false
        },
        {
            "name": "eder01910b",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder01910_7",
            "typeName": "bigint",
            "nullable": true
        }
    ],
    "primaryKey": [
        "operativo",
        "id_caso",
        "hogar",
        "p0",
        "hijo",
        "annio_h"
    ],
    "detailTables": [],
    "foreignKeys": [
        {
            "references": "hijos",
            "fields": [
                "operativo",
                "id_caso",
                "hogar",
                "p0",
                "hijo"
            ]
        }
    ]
};
}