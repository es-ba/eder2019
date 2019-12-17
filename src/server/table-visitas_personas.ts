"use strict";
                
import {TableDefinition, TableContext} from "backend-plus";
export function visitas_personas(context:TableContext):TableDefinition {
    var isAdmin=context.user.rol==='admin';
    var isProcesamiento=context.user.rol==='procesamiento';
    var hasProcesamientoPermision=isProcesamiento || isAdmin;
    return {
    "name": "visitas_personas",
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
            "name": "visita_p",
            "typeName": "bigint",
            "nullable": false
        },
        {
            "name": "ti7_fecha",
            "typeName": "date",
            "nullable": true
        },
        {
            "name": "ti7_hora",
            "typeName": "interval",
            "nullable": true
        },
        {
            "name": "ti7_obs",
            "typeName": "text",
            "nullable": true
        }
    ],
    "primaryKey": [
        "operativo",
        "enc",
        "hogar",
        "p0",
        "visita_p"
    ],
    "detailTables": [],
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