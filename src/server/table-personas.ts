"use strict";
                
import {TableDefinition, TableContext} from "backend-plus";

export function personas(context:TableContext):TableDefinition {
    var isAdmin=context.user.rol==='admin';
    var isProcesamiento=context.user.rol==='procesamiento';
    var hasProcesamientoPermision=isProcesamiento || isAdmin;

    context.puede
    return {
    "name": "personas",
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
            "name": "p1",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "p2",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "p3a",
            "typeName": "date",
            "nullable": true
        },
        {
            "name": "p3b",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "seleccion",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "p4",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "e2",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "e6a",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "e12a",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "e13",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "e16a",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "ti7",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "ti1",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "ti2",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "ti3",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "ti4",
            "typeName": "interval",
            "nullable": true
        },
        {
            "name": "ti6",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "espti6_4",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "eder1_1mes",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder1_1annio",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "retro",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder13_0",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder13_1",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "esp13_1_2",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "esp13_1_3",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "esp13_1_4",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "eder13_2",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder13_3",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder13_4",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder13_5",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder13_6",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder13_7",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "eder13_7h",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "eder13_8",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "eder13_9",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder13_10",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "eder14_0",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder14_1",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "esp14_1_2",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "esp_14_1_3",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "esp_14_1_4",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "eder14_2",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder14_3",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder14_4",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder14_5",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder14_6",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder14_7",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "eder14_7h",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "eder14_8",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "eder14_9",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder14_10",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "eder15_1",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder15_2",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder16",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "observaciones",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "ti5",
            "typeName": "interval",
            "nullable": true
        },
        {
            "name": "f2_fin",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "f3_fin",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "f4_fin",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "f5_fin",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "f5_10_fin",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "f6_2a_fin",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "f6_2b_fin",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "f6_2c_fin",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "f6_2d_fin",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "f6_2e_fin",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "f6_3_fin",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "f7_3_fin",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "f7_4_fin",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "f7_5_fin",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "f7_6_fin",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "f7_7_fin",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "f8_padre_fin", // manual
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "f9_1_fin",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "f9_2_fin",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "f9_3_fin",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "f10_padre_fin", // manual
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "f11_fin",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "f12_1_fin",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "f12_1b_fin",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "f12_1c_fin",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "f12_1d_fin",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "f12_1e_fin",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "f12_1f_fin",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "f12_3_fin",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder2_1",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder2_1_2_esp",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "eder2_1_3_esp",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "eder2_1_4_esp",
            "typeName": "text",
            "nullable": true
        },
        {
            "name": "eder2_2",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder3_1",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder4_1",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder4_4", // hay una igual en conyuges?
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder4_5",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder4_6",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder5_1",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder6_1",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder6_2a_dis",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder6_2b_dis",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder6_2c_dis",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder6_2d_dis",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder6_2e_dis",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder7_1",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder7_1a",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder7_2",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder7_2b",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder7_3_dis",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder7_4_dis",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder7_5_dis",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder7_6_dis",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder7_7_dis",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder8_1",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "f_cony",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder9_1_dis",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder9_2_dis",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder9_3_dis",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder10_1",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder10_1a",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "f_hijos",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder10_9",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder11_1",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder11_2",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder11_2a",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder12_1a_dis",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder12_1b_dis",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder12_1c_dis",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder12_1d_dis",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder12_1e_dis",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder12_1f_dis",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder12_3_dis",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "rama_padre",
            "typeName": "integer",
            "nullable": true,
            "editable": hasProcesamientoPermision
        },
        {
            "name": "obs_rama_padre",
            "typeName": "text",
            "nullable": true,
            "editable": hasProcesamientoPermision
        },
        {
            "name": "ocu_padre",
            "typeName": "integer",
            "nullable": true,
            "editable": hasProcesamientoPermision
        },
        {
            "name": "obs_ocu_padre",
            "typeName": "text",
            "nullable": true,
            "editable": hasProcesamientoPermision
        },
        {
            "name": "rama_madre",
            "typeName": "integer",
            "nullable": true,
            "editable": hasProcesamientoPermision
        },
        {
            "name": "obs_rama_madre",
            "typeName": "text",
            "nullable": true,
            "editable": hasProcesamientoPermision
        },
        {
            "name": "ocu_madre",
            "typeName": "integer",
            "nullable": true,
            "editable": hasProcesamientoPermision
        },
        {
            "name": "obs_ocu_madre",
            "typeName": "text",
            "nullable": true,
            "editable": hasProcesamientoPermision
        }
    ],
    "primaryKey": [
        "operativo",
        "enc",
        "hogar",
        "p0"
    ],
    "detailTables": [
        {
            "table": "conyuges",
            "fields": [
                "operativo",
                "enc",
                "hogar",
                "p0"
            ],
            "abr": "c"
        },
        {
            "table": "hijos",
            "fields": [
                "operativo",
                "enc",
                "hogar",
                "p0"
            ],
            "abr": "h"
        },
        {
            "table": "visitas_personas",
            "fields": [
                "operativo",
                "enc",
                "hogar",
                "p0"
            ],
            "abr": "v"
        },
        {
            "table": "annios_personas",
            "fields": [
                "operativo",
                "enc",
                "hogar",
                "p0"
            ],
            "abr": "a"
        }
    ],
    "foreignKeys": [
        {
            "references": "hogares",
            "fields": [
                "operativo",
                "enc",
                "hogar"
            ]
        },
        {
            "references": "rama",
            "alias": "rmadre",
            "fields": [{source: "rama_madre", target:'rama'}]
        },
        {
            "references": "ocupacion",
            "alias": "ocumadre",
            "fields": [{source: "ocu_madre", target:'ocupacion'}]
        },
        {
            "references": "rama",
            "alias": "rpadre",
            "fields": [{source: "rama_padre", target:'rama'}]
        },
        {
            "references": "ocupacion",
            "alias": "ocupadre",
            "fields": [{source: "ocu_padre", target:'ocupacion'}]
        }
    ],
    sql:{
        isReferable:true
    }
};
}