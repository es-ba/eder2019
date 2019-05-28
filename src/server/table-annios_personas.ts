"use strict";
                
import {TableDefinition, TableContext} from "backend-plus";
export function annios_personas(context:TableContext):TableDefinition {
    var admin=context.user.rol==='admin';
    return {
    "name": "annios_personas",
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
            "name": "annio",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "edad",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "annio_p",
            "typeName": "bigint",
            "nullable": false
        },
        {
            "name": "eder2b",
            "typeName": "bigint",
            "nullable": true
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
            "name": "eder3a",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder3b",
            "typeName": "bigint",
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
            "name": "eder5a",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder5b",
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
            "name": "eder11a",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder11b",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder11_1",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder12a",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder12b",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder12_2a",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder12_2b",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder12_2c",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder12_2d",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder12_2e",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder12_2f",
            "typeName": "bigint",
            "nullable": true
        },
        {
            "name": "eder12_4",
            "typeName": "bigint",
            "nullable": true
        }
    ],
    "primaryKey": [
        "operativo",
        "id_caso",
        "hogar",
        "p0",
        "annio_p"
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