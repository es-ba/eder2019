"use strict";
                
import {TableDefinition, TableContext} from "backend-plus";
export function annios_personas(context:TableContext):TableDefinition {
    var isAdmin=context.user.rol==='admin';
    var isProcesamiento=context.user.rol==='procesamiento';
    var hasProcesamientoPermision=isProcesamiento || isAdmin;
    return {
    "name": "annios_personas",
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
            "name": "annio",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "edad",
            "typeName": "bigint",
            "nullable": false
        },
        {
            "name": "eder2_3",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder2_3_2_esp",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "eder2_3_3_esp",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "eder2_3_4_esp",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "eder3_2",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder3_3",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder3_4",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder3_5",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder3_6",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder3_7",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder4_2",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder4_3",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder5_2",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder5_3",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "eder5_3h",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "eder5_4",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "eder5_5",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "eder5_6",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder5_7",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder5_8",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder5_9",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder5_10",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder6_2a",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder6_2b",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder6_2c",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder6_2d",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder6_2e",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder6_3",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder7_3",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder7_4",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder7_5",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder7_6",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder7_7",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder9_1",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder9_2",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder9_3",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder11_3",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder12_1a",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder12_1b",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder12_1c",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder12_1d",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder12_1e",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder12_1f",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder12_4",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "rama",
            "typeName": "integer",
            "nullable": true,
            "editable": hasProcesamientoPermision
        },
        {
            "name": "obs_rama",
            "typeName": "text",
            "nullable": true,
            "editable": hasProcesamientoPermision
        },
        {
            "name": "ocu",
            "typeName": "integer",
            "nullable": true,
            "editable": hasProcesamientoPermision
        },
        {
            "name": "obs_ocu",
            "typeName": "text",
            "nullable": true,
            "editable": hasProcesamientoPermision
        }
    ],
    "primaryKey": [
        "operativo",
        "enc",
        "hogar",
        "p0",
        "edad"
    ],
    constraints:[{consName: 'annio debe ser unico', constraintType: 'unique', fields: ["operativo","enc","hogar","p0","annio"]}],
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
        },
        {
            "references": "rama",
            "fields": ["rama"]
        },
        {
            "references": "ocupacion",
            "fields": [{source:'ocu', target:'ocupacion'}]
        }
    ],
    sql:{
        isReferable:true
    }
};
}