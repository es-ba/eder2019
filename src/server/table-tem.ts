"use strict";
                
import {TableDefinition, TableContext} from "backend-plus";
export function tem(context:TableContext):TableDefinition {
    var admin=context.user.rol==='admin';
    return {
    "name": "tem",
    "fields": [
        {
            "name": "operativo",
            "typeName": "text",
            "visible": false,
            "nullable": false
        },
        {
            "name": "id_caso",
            "typeName": "text",
            "nullable": false
        }
    ],
    "primaryKey": [
        "operativo",
        "id_caso"
    ],
    "detailTables": [
        {
            "table": "hogares",
            "fields": [
                "operativo",
                "id_caso"
            ],
            "abr": "h"
        }
    ]
};
}