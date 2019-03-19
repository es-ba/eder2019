"use strict";
                
import {TableDefinition, TableContext} from "backend-plus";
export function visitas_hogar(context:TableContext):TableDefinition {
    var admin=context.user.rol==='admin';
    return {
    "name": "visitas_hogar",
    "fields": [
        {
            "name": "visita",
            "typeName": "bigint"
        },
        {
            "name": "visita_fecha",
            "typeName": "bigint"
        },
        {
            "name": "visita_hora",
            "typeName": "bigint"
        }
    ],
    "primaryKey": [
        "id_caso",
        "hogar",
        "visita"
    ],
    "detailTables": [],
    "foreignKeys": [
        {
            "references": "hogares",
            "fields": [
                "id_caso",
                "hogar"
            ]
        }
    ]
};
}