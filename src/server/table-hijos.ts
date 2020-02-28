"use strict";
                
import {TableDefinition, TableContext} from "backend-plus";
export function hijos(context:TableContext):TableDefinition {
    var isAdmin=context.user.rol==='admin';
    var isProcesamiento=context.user.rol==='procesamiento';
    var hasProcesamientoPermision=isProcesamiento || isAdmin;
    return {
    "name": "hijos",
    editable: hasProcesamientoPermision,
    allow:{delete:isAdmin, insert:isAdmin},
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
            "name": "f10_fin",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "hijo",
            "typeName": "bigint",
            "nullable": false
        },
        {
            "name": "eder10_2a",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "eder10_2b",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder10_3",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder10_4",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder10_5",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder10_6",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder10_6_esp",
            "typeName": "bigint",
            "nullable": true
        }
    ],
    "primaryKey": [
        "operativo",
        "enc",
        "hogar",
        "p0",
        "hijo"
    ],
    "detailTables": [
        {
            "table": "annios_hijos",
            "fields": [
                "operativo",
                "enc",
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
                "enc",
                "hogar",
                "p0"
            ]
        }
    ],
    sql:{
        isReferable:true
    }
};
}