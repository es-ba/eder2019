"use strict";
                
import {TableDefinition, TableContext} from "backend-plus";
export function visitas_personas(context:TableContext):TableDefinition {
    var admin=context.user.rol==='admin';
    return {
    "name": "visitas_personas",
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
            "name": "visita_p",
            "typeName": "bigint",
            "nullable": false
        },
        {
            "name": "fecha",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "hora",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "obs_ti7",
            "typeName": "bigint",
            "nullable": true
        }
    ],
    "primaryKey": [
        "operativo",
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
                "operativo",
                "id_caso",
                "hogar",
                "p0"
            ]
        }
    ]
};
}