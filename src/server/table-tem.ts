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
        { name: "ver", typeName: 'text'    , clientSide:'verCaso', editable:false  },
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
            "name": "carga_rol",
            "typeName": "integer"
        },
        {
            "name": "carga_persona",
            "typeName": "integer"
        },
        {
            "name": "carga_fecha",
            "typeName": "date"
        },
        {
            "name": "cohorte",
            "typeName": "text"
        },
        {
            "name": "dispositivo",
            "typeName": "text"
        },
        {
            "name": "estado",
            "typeName": "text"
        },
        {
            "name": "sexo",
            "typeName": "text"
        },
        {
            "name": "zona",
            "typeName": "text"
        },
        {
            "name": "periodicidad",
            "typeName": "text"
            ,visible: false
        },
        {
            "name": "participacion",
            "typeName": "integer"
            ,visible: false
        },
        {
            "name": "reserva",
            "typeName": "text"
            ,visible: false
        },
        {
            "name": "areaup",
            "typeName": "text"  //nullable por dominio 5
            ,visible: false
        },
        {
            "name": "rotacion_etoi",
            "typeName": "integer" 
            ,visible: false
        },
        {
            "name": "rotacion_eah",
            "typeName": "integer"
            ,visible: false
        },
        {
            "name": "trimestre",
            "typeName": "integer"
            ,visible: false
        },
        {
            "name": "procedencia",
            "typeName": "text" 
            ,visible: false
        },
        {
            "name": "tipoviviendaparticular",
            "typeName": "text"
            ,visible: false
        },
        {
            "name": "sel_etoi_villa",
            "typeName": "integer"
            ,visible: false
        },
        {
            "name": "marco",
            "typeName": "integer"
            ,visible: false
        },
        {
            "name": "codpos",
            "typeName": "integer"
        },
        {
            "name": "area",
            "typeName": "integer"
            ,visible: false
        },
        {
            "name": "comuna",
            "typeName": "integer",
            "nullable": false  
        },
        {
            "name": "dominio",
            "typeName": "integer"
            ,visible: false
        },
        {
            "name": "estrato_ing",
            "typeName": "integer"
            ,visible: false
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
            "typeName": "text" 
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
            "typeName": "text"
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
    foreignKeys:[
        {references:'cohortes', fields:['cohorte']},
        {references:'zonas'   , fields:['zona'   ]},
        {references:'sexo'    , fields:['sexo'   ]},
        {references:'estados' , fields:['estado' ]},
        {references:'personal' , fields:[{source:'carga_persona', target:'persona'}]},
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
