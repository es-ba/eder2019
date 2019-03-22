"use strict";
                
import {TableDefinition, TableContext} from "backend-plus";
export function visitas_hogar(context:TableContext):TableDefinition {
    var admin=context.user.rol==='admin';
    return {
    "name": "visitas_hogar",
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
            "name": "visita",
            "typeName": "bigint",
            "nullable": false
        },
        {
            "name": "visita_fecha",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "visita_hora",
            "typeName": "bigint",
            "nullable": true
        }
    ],
    "primaryKey": [
        "operativo",
        "id_caso",
        "hogar",
        "visita"
    ],
    "detailTables": [],
    "foreignKeys": [
        {
            "references": "hogares",
            "fields": [
                "operativo",
                "id_caso",
                "hogar"
            ]
        }
    ]
};
}