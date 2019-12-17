"use strict";
                
import {TableDefinition, TableContext} from "backend-plus";
export function hogares(context:TableContext):TableDefinition {
    var isAdmin=context.user.rol==='admin';
    var isProcesamiento=context.user.rol==='procesamiento';
    var hasProcesamientoPermision=isProcesamiento || isAdmin;
    return {
    "name": "hogares",
    editable: hasProcesamientoPermision,
    allow:{delete:isAdmin, insert:isAdmin},
    "fields": [
        {
            "name": "operativo",
            "typeName": "text",
            "visible": false,
            "nullable": false
        },
        {
            "name": "enc",
            "typeName": "text",
            "nullable": false
        },
        {
            "name": "id_caso",
            "typeName": "text",
            "nullable": false
        },
        {
            "name": "vh",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "hogar",
            "typeName": "bigint",
            "nullable": false
        },
        {
            "name": "entrea",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "f_realiz_o",
            "typeName": "date",
            "nullable": true
        },
        {
            "name": "nombrer",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "v1",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "total_h",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "f1_f1_1",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "f1_f1_2",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "f1_f1_3",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "cho_m",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "respond",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "total_m",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "total_r",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "m_selec",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "t1_a",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "razon",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "razon_1",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "razon_2",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "razon_3",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "razon_4",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "razon_5",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "razon_6",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "esp6_4",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "razon_7",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "razon_8",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "razon_9",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "telefono_fijo",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "telefono_movil",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "s1a1_obs",
            "typeName": "text",
            "nullable": true
        }
    ],
    "primaryKey": [
        "operativo",
        "enc",
        "hogar"
    ],
    constraints:[{consName: 'id_caso debe ser unico', constraintType: 'unique', fields: ['operativo', 'id_caso']}],
    "detailTables": [
        {
            "table": "visitas_hogar",
            "fields": [
                "operativo",
                "enc",
                "hogar"
            ],
            "abr": "v"
        },
        {
            "table": "personas",
            "fields": [
                "operativo",
                "enc",
                "hogar"
            ],
            "abr": "p"
        }
    ],
    "foreignKeys": [
        {
            "references": "tem",
            "fields": [
                "operativo",
                "enc"
            ]
        }
    ],
    sql:{
        isReferable:true
    }
};
}