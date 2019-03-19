"use strict";
                
import {TableDefinition, TableContext} from "backend-plus";
export function visitas_personas(context:TableContext):TableDefinition {
    var admin=context.user.rol==='admin';
    return {
    "name": "visitas_personas",
    "fields": [
        {
            "name": "visita_p",
            "typeName": "bigint"
        },
        {
            "name": "fecha",
            "typeName": "bigint"
        },
        {
            "name": "hora",
            "typeName": "bigint"
        },
        {
            "name": "obs_ti7",
            "typeName": "bigint"
        }
    ],
    "primaryKey": [
        "id_caso",
        "hogar",
        "p0",
        "visita_p"
    ],
    "detailTables": [],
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