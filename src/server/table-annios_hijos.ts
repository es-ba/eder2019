"use strict";
                
import {TableDefinition, TableContext} from "backend-plus";
export function annios_hijos(context:TableContext):TableDefinition {
    var isAdmin=context.user.rol==='admin';
    var isProcesamiento=context.user.rol==='procesamiento';
    var hasProcesamientoPermision=isProcesamiento || isAdmin;
    return {
    "name": "annios_hijos",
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
            "name": "hijo",
            "typeName": "bigint",
            "nullable": false
        },
        {
            "name": "annio_h",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "edad_h",
            "typeName": "bigint",
            "nullable": false
        },
        {
            "name": "eder10_7",
            "typeName": "bigint",
            "nullable": true
        }
    ],
    "primaryKey": [
        "operativo",
        "enc",
        "hogar",
        "p0",
        "hijo",
        "edad_h"
    ],
    constraints:[{consName: 'annio debe ser unico', constraintType: 'unique', fields: ["operativo","enc","hogar","p0","hijo", "annio_h"]}],
    "detailTables": [],
    "foreignKeys": [
        {
            "references": "hijos",
            "fields": [
                "operativo",
                "enc",
                "hogar",
                "p0",
                "hijo"
            ]
        }
    ],
    sql:{
        isReferable:true
    }
};
}