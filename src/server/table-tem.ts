"use strict";
                
import {TableDefinition, TableContext} from "backend-plus";
export function tem(context:TableContext):TableDefinition {
    var admin=context.user.rol==='admin';
    return {
    "name": "tem",
    editable: admin,
    "fields": [
        {
            "name": "operativo",
            "typeName": "text",
            "nullable": false
        },
        {
            "name": "id_caso",  //consulta se reemplaza por enc (integer)? 
            "typeName": "text",
            "nullable": false
        },
        {
            "name": "lote",
            "typeName": "integer",
            "nullable":false
        },
        {
            "name": "semana", //nullable false
            "typeName": "integer"
        },
        {
            "name": "periodicidad",
            "typeName": "text"
        },
        {
            "name": "participacion",
            "typeName": "integer"
        },
        {
            "name": "reserva",
            "typeName": "text"
        },
        {
            "name": "areaup",
            "typeName": "text"  //nullable por dominio 5
        },
        {
            "name": "rotacion_etoi",
            "typeName": "integer" 
        },
        {
            "name": "rotacion_eah",
            "typeName": "integer"
        },
        {
            "name": "trimestre",
            "typeName": "integer"
        },
        {
            "name": "procedencia",
            "typeName": "text" 
        },
        {
            "name": "tipoviviendaparticular",
            "typeName": "text"
        },
        {
            "name": "sel_etoi_villa",
            "typeName": "integer"
        },
        {
            "name": "marco",
            "typeName": "integer"
        },
        {
            "name": "zona",
            "typeName": "integer"
        },
        {
            "name": "codpos",
            "typeName": "integer",
            "nullable": false  
        },
        {
            "name": "area",
            "typeName": "integer"
        },
        {
            "name": "comuna",
            "typeName": "integer",
            "nullable": false  
        },
        {
            "name": "dominio",
            "typeName": "integer"
        },
        {
            "name": "estrato_ing",
            "typeName": "integer"
        },
        {
            "name": "fraccion",
            "typeName": "integer",
            "nullable": false  
        },
        {
            "name": "radio",
            "typeName": "integer",
            "nullable": false  
        },
        {
            "name": "manzana",
            "typeName": "integer",
            "nullable": false  
        },
        {
            "name": "clado",
            "typeName": "integer",
            "nullable": false  
        },
        {
            "name": "id_marco",
            "typeName": "bigint",
            "nullable": false  
        },
        {
            "name": "ccodigo",
            "typeName": "integer",
            "nullable": false  
        },
        {
            "name": "cnombre",
            "typeName": "text",
            "nullable": false  
        },
        {
            "name": "nrocatastral",
            "typeName": "integer",
            "nullable": false  
        },
        {
            "name": "piso",
            "typeName": "text",
            "nullable": false  
        },
        {
            "name": "cuerpo",
            "typeName": "text"
        },
        {
            "name": "departamento",
            "typeName": "text"
        },
        {
            "name": "habitacion",
            "typeName": "text"
        },
        {
            "name": "barrio",
            "typeName": "text",
            "nullable": false 
        },
        {
            "name": "obs",
            "typeName": "text"
        },   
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
