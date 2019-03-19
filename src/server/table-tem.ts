"use strict";
                
import {TableDefinition, TableContext} from "backend-plus";
export function tem(context:TableContext):TableDefinition {
    var admin=context.user.rol==='admin';
    return {
    "name": "tem",
    "fields": [
        {
            "name": "id_caso",
            "typeName": "text",
            "nullable": false
        }
    ],
    "primaryKey": [
        "id_caso"
    ],
    "detailTables": [
        {
            "table": "hogares",
            "fields": [
                "id_caso"
            ],
            "abr": "h"
        }
    ]
};
}