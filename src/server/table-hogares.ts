"use strict";
                
import {TableDefinition, TableContext} from "backend-plus";
export function hogares(context:TableContext):TableDefinition {
    var admin=context.user.rol==='admin';
    return {
    "name": "hogares",
    "fields": [
        {
            "name": "hogar",
            "typeName": "bigint"
        },
        {
            "name": "entrea",
            "typeName": "bigint"
        },
        {
            "name": "respond",
            "typeName": "bigint"
        },
        {
            "name": "nombrer",
            "typeName": "bigint"
        },
        {
            "name": "f_realiz_o",
            "typeName": "bigint"
        },
        {
            "name": "v1",
            "typeName": "bigint"
        },
        {
            "name": "total_h",
            "typeName": "bigint"
        },
        {
            "name": "vh",
            "typeName": "bigint"
        },
        {
            "name": "f1_f1_1",
            "typeName": "bigint"
        },
        {
            "name": "f1_f1_2",
            "typeName": "bigint"
        },
        {
            "name": "f1_f1_3",
            "typeName": "bigint"
        },
        {
            "name": "cho_m",
            "typeName": "bigint"
        },
        {
            "name": "total_m",
            "typeName": "bigint"
        },
        {
            "name": "m_selec",
            "typeName": "bigint"
        },
        {
            "name": "t1_a",
            "typeName": "bigint"
        },
        {
            "name": "razon",
            "typeName": "bigint"
        },
        {
            "name": "razon_1",
            "typeName": "bigint"
        },
        {
            "name": "razon_2",
            "typeName": "bigint"
        },
        {
            "name": "razon_3",
            "typeName": "bigint"
        },
        {
            "name": "razon_4",
            "typeName": "bigint"
        },
        {
            "name": "razon_5",
            "typeName": "bigint"
        },
        {
            "name": "razon_6",
            "typeName": "bigint"
        },
        {
            "name": "esp6_4",
            "typeName": "bigint"
        },
        {
            "name": "razon_7",
            "typeName": "bigint"
        },
        {
            "name": "razon_8",
            "typeName": "bigint"
        },
        {
            "name": "razon_9",
            "typeName": "bigint"
        },
        {
            "name": "telefono_fijo",
            "typeName": "bigint"
        },
        {
            "name": "telefono_movil",
            "typeName": "bigint"
        },
        {
            "name": "s1a1_obs",
            "typeName": "bigint"
        }
    ],
    "primaryKey": [
        "id_caso",
        "hogar"
    ],
    "detailTables": [
        {
            "table": "personas",
            "fields": [
                "id_caso",
                "hogar"
            ],
            "abr": "p"
        },
        {
            "table": "visitas_hogar",
            "fields": [
                "id_caso",
                "hogar"
            ],
            "abr": "v"
        }
    ],
    "foreignKeys": [
        {
            "references": "tem",
            "fields": [
                "id_caso"
            ]
        }
    ]
};
}