"use strict";
                
import {TableDefinition, TableContext} from "backend-plus";
export function visitas_hogar(context:TableContext):TableDefinition {
    var isAdmin=context.user.rol==='admin';
    var isProcesamiento=context.user.rol==='procesamiento';
    var hasProcesamientoPermision=isProcesamiento || isAdmin;
    return {
    "name": "visitas_hogar",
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
            "name": "visita",
            "typeName": "bigint",
            "nullable": false
        },
        {
            "name": "visita_fecha",
            "typeName": "date",
            "nullable": true
        },
        {
            "name": "visita_hora",
            "typeName": "interval",
            "nullable": true
        },
        {
            "name": "visita_obs",
            "typeName": "text",
            "nullable": true
        }
    ],
    "primaryKey": [
        "operativo",
        "enc",
        "hogar",
        "visita"
    ],
    "detailTables": [],
    "foreignKeys": [
        {
            "references": "hogares",
            "fields": [
                "operativo",
                "enc",
                "hogar"
            ]
        }
    ],
    sql:{
        isReferable:true
    }
};
}