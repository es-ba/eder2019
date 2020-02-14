"use strict";
                
import {TableDefinition, TableContext} from "backend-plus";
export function annios_conyuges(context:TableContext):TableDefinition {
    var isAdmin=context.user.rol==='admin';
    var isProcesamiento=context.user.rol==='procesamiento';
    var hasProcesamientoPermision=isProcesamiento || isAdmin;
    return {
    "name": "annios_conyuges",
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
            "name": "conyuge",
            "typeName": "bigint",
            "nullable": false
        },
        {
            "name": "annio_c",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "edad_c",
            "typeName": "bigint",
            "nullable": false
        },
        {
            "name": "eder8_3",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder8_6",
            "typeName": "bigint",
            "nullable": true
        }
    ],
    "primaryKey": [
        "operativo",
        "enc",
        "hogar",
        "p0",
        "conyuge",
        "edad_c"
    ],
    constraints:[{consName: 'annio debe ser unico', constraintType: 'unique', fields: ["operativo","enc","hogar","p0","conyuge","annio_c"]}],
    "detailTables": [],
    "foreignKeys": [
        {
            "references": "conyuges",
            "fields": [
                "operativo",
                "enc",
                "hogar",
                "p0",
                "conyuge"
            ]
        }
    ],
    sql:{
        isReferable:true
    }
};
}